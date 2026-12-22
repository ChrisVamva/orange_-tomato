

# Martel: Persistence by Construction

**Short version.** 
World Labs' Martel generates one explicit 3D world from a single image — Gaussian splats or a relightable PBR mesh — so every view renders from the same committed scene. I read the full tech report and searched it for generation-quality scores, baselines, runtime, and hardware; the mechanism is documented in detail and the quality is not measured in it. By editorial inference, the boundary is exact: consistency of the committed scene is what the design buys, and correctness of the unseen geometry inside that scene is what remains untested by any number in the report.

![Infographic: three ways to keep a world — views, code, and native 3D. Scale ladder from 10m block to 80m world to 360m tiled scene. Zero reported generation-quality scores in the tech report: mechanism documented, quality unmeasured. World Labs, 21 Dec 2026.](/images/artwork/world-labs-martel-persistent-3d-lead.webp)


On 2026-12-21, World Labs published a system that turns one conditioning image into a committed 3D block you can orbit and return to. One image in, one committed 3D world out: that is the bet in Martel, published with a 31-page technical report the same day. If you build simulation environments, game worlds, or agents that act in generated spaces, the bet is not really about Martel yet. It is about a choice you already face in some form: do you store a world as a stream of views, as code that builds it, or as the 3D scene itself? Each choice fails differently when you return to a place from a new angle, and Martel is an unusually well-documented attempt to pick the third door.

## Three ways to keep a world

I found the clearest statement of the choice in the report's own introduction. A single conditioning image fits many possible 3D worlds, so “[g]enerating a persistent world requires committing to just one of them, so that unseen views are correctly resolved” in the [technical report](https://wlt-ai-cdn.art/martel/assets/tech-report/261221/martel.pdf). The three routes differ in what they commit to.

| Route | What persists | Where it breaks |
|---|---|---|
| Views (Atlas) | Posed images, fused into 3D afterward | Authors frame view fusion as needing reconciliation across generated views; no benchmark in the report |
| Code (agentic) | A program built from primitives and operations | Organic shapes need elaborate primitive-by-primitive construction |
| Native 3D (Martel) | The generated 3D scene itself | Unseen geometry is guessed once and then frozen (editorial inference) |

Martel's authors put the native route in one sentence: “All views are then rendered from the same underlying scene, so persistence follows by construction.” Their framing of the alternatives is theirs, not a neutral benchmark — the report argues the fork and then develops only its own side of it. The code route gets the fairest treatment in that argument: it is compact and precise for structured, repeated forms. The cost the authors name is expressiveness at the other end: organic shapes need elaborate primitive-by-primitive construction. Their proposed future is hybrid: an agent building structured parts with code and organic parts with a native generator like Martel.

The question the report sets itself is the right one: “can a model pretrained to generate views of a scene then learn to generate the scene itself?” Everything after that question is architecture and data.

## What Martel builds

The mechanism starts from Atlas, World Labs' autoregressive view-synthesis model. In Atlas, a camera pose specifies which view to generate; in Martel, the pose of a 3D block relative to the input camera specifies which volume of space to generate. The authors initialize a 14B-parameter diffusion transformer from Atlas weights and extend its relative camera encoding to relate each image patch to each 3D latent cell. Three such 14B models are trained — one for geometry, one for PBR materials, one for 3D Gaussians — and geometry plus either appearance model produces a complete block.

Geometry is generated coarse-to-fine. A coarse 64³ grid marks cells near a surface; the fine truncated-UDF grid (512³, then 1024³ in a 10m block — roughly 1–2cm voxels) is encoded only on those active cells. Appearance comes in two forms from the same geometry: Gaussian splats with lighting baked in, or a triangle mesh with PBR materials you can relight and edit in standard 3D tools. Outdoors, 10m detail blocks refine an 80m layout block generated whole first, so streets and rooflines are allocated before detail exists. Tiling map-conditioned layout blocks extends scenes to 360m × 360m in the report's largest examples.

The data recipe is doing as much work as the architecture. Explicit 3D assets are scarce, so the authors fuse posed RGB-D captures offline into the same UDF target meshes provide, yielding about 5 × 10¹¹ geometry latent tokens. One named source is the game world Pax Dei, supplied by its developer Mainframe as both exported meshes and rendered RGB-D; the report states no player data was used. A decoder detail follows the same pattern: the fine decoder originally only saw encoder latents, so generated latents decoded into holes and loose fragments; fine-tuning the decoder on the generator's own latents is reported to leave far fewer of both (Figure 4).

That last claim is qualitative, not quantitative: Figure 4 shows far fewer holes and fragments, with no artifact rate attached.

> **The number: 0.** Reported generation-quality scores in the Martel tech report — no PSNR, no Chamfer distance, no user study, no baseline against Atlas view-fusion or a code-based pipeline. **What it means:** every quality impression you form from Martel rests on author-selected figures, and SSIM/LPIPS in the report attach to tokenizer training losses, not to generated worlds. **What it doesn't mean:** it does not mean the results are bad; unmeasured and poor are different findings, and nothing I read in the report measures the committed world against ground truth from novel views. **Takeaways:** (1) ask for a novel-view metric computed on the committed scene, not on the input view; (2) ask for the Atlas-route comparison on the same images, since Martel inherits from Atlas; (3) ask for error split by seen vs. occluded region — that split is where the by-construction claim either holds or leaks.

## Where the commitment hides its guesses

By editorial inference from the commitment framing and §9 — not a measurement in the report — commitment does not abolish guessing; it moves it into the unseen geometry and freezes it there. Everything the input image does not show — the back of the building, the interior of the occluded courtyard — is generated once, at generation time, and then rendered faithfully forever. Consistency is guaranteed by the representation; correctness of the unseen is not, and the authors locate the weakness in the same place: “Behind heavy occlusion and on back sides, the results tend to be noisier,” and “the image constrains only part of that world, and less of it as the world grows.”

Read that limit against the scale claims. A 10m block hides less behind its own surfaces than an 80m town does, and the report's own remedy for larger worlds is a different condition entirely: top-down maps, which “describe every part of a world” and are “a much better condition for larger worlds.” That is honest engineering and also a quiet transfer of authorship — the bigger the world, the more the layout comes from a human-drawn map rather than the single image that headlines the result. Figure 4 adds a second, mechanical failure mode inside the pipeline itself: generated latents are slightly off the distribution the decoder expects, and that gap becomes holes and fragments until the decoder is retrained on the generator's errors. The report's phrase is “far fewer”, with no artifact rate attached.

You may read this two ways, and the report does not settle between them. Either Martel has found the right persistent state and the remaining work is measurement discipline, or it has built a very consistent way to freeze first guesses. The evidence in the report supports the mechanism of the first reading and the location of the risk in the second.

## Editing a committed world

The practical dividend of an explicit scene is that you can touch it. Mesh worlds carry PBR materials, so you can relight a street or swap a surface without regenerating the block. From a top-down semantic and height map, edits such as widening an alley or replanting a parking lot regenerate only the changed region while the rest of the city stays as it was. Objects can be copied, moved, rotated, and scaled in 3D because the voxel layout knows what belongs to what; move a tower and Martel regenerates splats for the vacated ground from a picture of the spot. The report does not benchmark editing across the three routes; within Martel, editing is presented through author demos.

Time is the one operational number offered anywhere, and it comes from the blog rather than the report: a 10m block from one image “in a minute.” Treat that minute as a vendor-reported claim about a single block, not as a budget for an 80m world.

## What you can inspect

- Read §9 of the tech report before the demos: the limitations there bound every scale claim in §§7–8.
- Open Figure 4 and look for a number next to “far fewer” holes and fragments.
- Search the report text for PSNR, Chamfer, a user study, or a baseline table — see the callout above.
- Check whether weights, an API, or code have been released since 2026-12-21; as of this writing the post calls Martel a research exploration and announces no artifact.
- If you evaluate Martel or a successor, request the three measurements from the callout box: novel-view error on the committed scene, the Atlas-route comparison, and error split by occlusion.

## What changes the judgment

Persistence by construction is a real architectural answer to a real failure — views that disagree with themselves on revisit — and Martel documents that answer with unusual completeness. What the report does not document is whether the committed world is any good where you cannot see it from the input image, and its own limitations section says that is exactly where results degrade. Hold both halves together: trust the consistency mechanism, withhold judgment on the unseen geometry.

What would change that withholding is specific and cheap to publish: a novel-view error metric on committed scenes, an Atlas-route comparison on identical inputs, and error reported separately for seen and occluded surfaces. With those three numbers, the by-construction claim becomes testable. Without them, the honest boundary stands — you are being asked to store your world in voxels on the strength of selected pictures, and the place the pictures cannot check is the place the design asks you to stop checking.

## Sources and method

I read World Labs' [Martel announcement](https://worldlabs.ai/blog/martel) and the full [Martel technical report](https://wlt-ai-cdn.art/martel/assets/tech-report/261221/martel.pdf) (31 pages, both dated 2026-12-21) on 2026-12-22. Mechanism, scale, data, and editing figures are the authors' reported results from author-selected examples; no independent replication was located at freeze. I searched the report's full text for PSNR, Chamfer distance, user studies, baselines, runtime, hardware, and training compute: SSIM and LPIPS appear only as tokenizer training losses, and the only runtime figure anywhere is the blog's “in a minute” per 10m block. No weights, API, or code were announced in either document, so no system was run for this audit; every quality statement above traces to the report's own figures and its §9 limitations. The clause labelled editorial inference is my inference from the report's commitment framing plus §9, not a measurement in the report.
