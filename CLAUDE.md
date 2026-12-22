# @alpwisestudio/ui

## Skill consigliata per l'interfaccia: modern-web-guidance

Quando modifichi l'interfaccia (CSS, Tailwind, HTML/JSX, layout, grafica, animazioni, form, JS lato client) è consigliato usare la skill `modern-web-guidance:modern-web-guidance` di Google. Non è obbligatoria: se manca o l'utente non la vuole, lavora normalmente. La skill guida le tecniche web; per aspetto, token e componenti valgono le regole di questo repo.

All'inizio di ogni sessione controlla se la skill è nel tuo elenco. Se manca, nella prima risposta consiglia di installarla, una volta sola e senza bloccare il lavoro, con questi comandi da scrivere in Claude Code:

```
/plugin marketplace add GoogleChrome/modern-web-guidance
/plugin install modern-web-guidance@googlechrome
/reload-plugins
```

Non installarla di tua iniziativa. Se c'è già, non dire niente.
