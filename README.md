# Gilberto Romero-Cano — Portfolio

Source for my portfolio site: **https://gilbertorcp.github.io/Portfolio/**

I'm a Computer Science student at CU Denver (B.S., expected May 2027) working on GPU computing, ML evaluation, and data pipelines.

## Featured projects

| Project | What it is | Repo |
|---|---|---|
| Relativistic Raymarcher | CUDA C++ and WebGPU metric compiler & geodesic tracer (black holes + Ellis wormhole) with forward-mode AD inverse fitting and cross-backend validation | [raymarcher](https://github.com/GIlbertoRCP/raymarcher) |
| predictive-audit | Checks a time-series forecasting result against causal baselines and leakage mistakes (5 of 6 audited models fail; 100× faster CBB) | [predictive_audit](https://github.com/GIlbertoRCP/predictive_audit) |
| Automata F1 | Live F1 telemetry site with a 3D showcase and race simulator, built around calibrated win odds frozen before each race and scored in public (started as a fork of a classmate's project) | [F1-Prediction](https://github.com/GIlbertoRCP/F1-Prediction) |
| Spatial Pipeline: Photo Hotspot Engine | Finds wildlife and nature photo hotspots in geotagged observations using equal-area hexes, Moran's I, Getis-Ord Gi* and seasonal lift | [spatial_pipeline](https://github.com/GIlbertoRCP/spatial_pipeline) |
| WhispNotes | Native macOS SwiftUI note app (v1.8.0) with offline Apple Speech / whisper.cpp transcription and local Apple Intelligence / Ollama AI | [whispNotes](https://github.com/GIlbertoRCP/whispNotes) |
| Movie Match | Live multiplayer movie guessing game with a server-authoritative engine (in progress) | [movie_match](https://github.com/GIlbertoRCP/movie_match) |
| Literature Companion | Local desktop RAG app (Tauri, FastAPI, ChromaDB) with hybrid retrieval and spaced repetition | [ficP](https://github.com/GIlbertoRCP/ficP) |
| Predictive Activation | Forecast-driven autoscaling benchmarked at equal cost on 12 Azure Functions apps (6,300 simulated weeks), grown out of a Kafka/LSTM SDN project | [Predictive_Activation](https://github.com/GIlbertoRCP/Predictive_Activation) |

## Stack

[Astro](https://astro.build) with MDX, React islands for the interactive demos, Tailwind CSS, and KaTeX for equations. It deploys to GitHub Pages through [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`.

`backend_api/` is an unused FastAPI prototype for an LLM-backed chat assistant. The live site's assistant runs entirely in the browser (`src/components/ChatWidget.jsx`).

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321/Portfolio/
npm run build    # static output in dist/
```

## Layout

```text
src/layouts/Layout.astro    shared nav, footer, chat widget
src/pages/index.astro       home page and project cards
src/pages/about.astro       about, education, certifications
src/pages/projects/*.mdx    one case-study page per project
src/components/*.jsx        interactive demos (illustrative, run in the browser)
public/assets/              project images and thumbnails
```
