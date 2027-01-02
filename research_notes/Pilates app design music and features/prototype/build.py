"""Joins src.html, figures.js and importer.js into the single file index.html."""
s=open('src.html').read()
open('index.html','w').write(s.replace('/*FIGURES*/',open('figures.js').read()).replace('/*READ*/',open('importer.js').read()))
