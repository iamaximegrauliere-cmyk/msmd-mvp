from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI(title="MSMD Backend")

# Restrict in real deployment
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class GenerateReq(BaseModel):
    theme: str
    step: str
    context: list[str] = []

class GenerateRes(BaseModel):
    text: str
    choices: list[dict] | None = None

@app.get("/health")
def health():
    return {"ok": True}

@app.post("/generate", response_model=GenerateRes)
def generate(req: GenerateReq):
    # Placeholder: return a deterministic, calm text; integrate GPT in V2
    base = {
        "foret": "Dans une forêt douce, un sentier de mousse guide tes pas au milieu des arbres endormis.",
        "ocean": "Au bord d’un océan tranquille, les vagues murmurent comme une berceuse.",
        "etoiles": "Sous un ciel étoilé, une brise légère fait scintiller les constellations.",
        "montagne": "Au creux d’une montagne paisible, un ruisseau chante doucement.",
        "savane": "Dans une savane dorée, l’air tiède berce l’herbe haute.",
        "neige": "Sur une plaine de neige lumineuse, tout semble calme et rassurant."
    }
    def choices1():
        return [{"id":"explorer","label":"Explorer doucement"},
                {"id":"ecouter","label":"Écouter les sons"},
                {"id":"respirer","label":"Respirer calmement"}]
    def choices2():
        return [{"id":"ami","label":"Rencontrer un ami"},
                {"id":"lumiere","label":"Suivre une petite lumière"},
                {"id":"reposer","label":"Se reposer un moment"}]

    if req.step == "intro":
        return {"text": base.get(req.theme, base["foret"]), "choices": choices1()}
    if req.step == "r1":
        c1 = (req.context + ["explorer"])[0]
        mapv = {
            "explorer": "Tu avances tranquillement et découvres des détails rassurants autour de toi.",
            "ecouter": "Tu fermes les yeux et les sons doux te racontent une histoire calme.",
            "respirer": "Ta respiration paisible rend le monde encore plus léger.",
        }
        return {"text": mapv.get(c1, mapv["explorer"]), "choices": choices2()}
    if req.step == "r2":
        c1 = (req.context + ["explorer"])[0]
        c2 = (req.context + ["ami"])[1]
        finale = f"Après avoir choisi de {c1} puis de {c2}, tu sens une sérénité qui t’enveloppe comme une couverture douce."
        return {"text": finale, "choices": None}
    if req.step == "final":
        return {"text": "Ce soir, ton rêve devient un endroit sûr, calme et lumineux.", "choices": None}
    return {"text": "", "choices": None}
