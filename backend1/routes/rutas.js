import { Router } from "express";

const router = Router();

var artistas = ["Van Gog", "Bethoven", "Mozart", "Da Vinci", "Vivaldi"];

router.get("/", (req, res) => {
  res.render("home", { artistas, title: "Inicio" });
});

router.get("/info/:c/:texto", (req, res) => {
  var c = req.params.c;
  var texto = req.params.texto;
  res.render("info", { c, texto, title: "Información" });
});

router.get("/contacto", (req, res) => {
  res.render("contacto", { title: "Contáctanos" });
});

export default router;
