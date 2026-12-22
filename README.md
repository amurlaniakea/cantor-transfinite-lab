# cantor-transfinite-lab

- **ES:** Laboratorio educativo interactivo (0 dependencias) sobre los infinitos transfinitos de Georg Cantor, el argumento diagonal, el conjunto de Cantor y la frontera lógica $\Omega$.
- **FR:** Laboratoire éducatif interactif (0 dépendance) sur les infinis transfinis de Georg Cantor, l'argument diagonal, l'ensemble de Cantor et la frontière logique $\Omega$.
- **EN:** Interactive educational lab (0 dependencies) exploring Georg Cantor's transfinite infinities, the diagonal argument, the Cantor set, and the logical frontier $\Omega$.

## Preguntas de debate (Matemáticas y Filosofía)
1. **Enumerabilidad vs. computabilidad:** ¿Qué diferencia existe entre que exista una biyección $\mathbb{N} \leftrightarrow \mathbb{Q}$ y que sea computable en tiempo finito?
2. **Realismo diagonal:** ¿El número diagonal inverso «preexiste» o emerge constructivamente frente a la enumeración supuesta?
3. **Medida nula y continuo:** ¿Cómo puede el conjunto de Cantor tener longitud $(2/3)^n \to 0$ y cardinalidad $2^{\aleph_0} = \mathfrak{c}$?
4. **Frontera $\Omega$ en ZFC:** ¿Por qué el conjunto universal $V$ genera $|\mathcal{P}(V)| > |V|$ y obliga a tratar $\Omega$ como clase propia?

## Verificación local
- `python3 scripts/verify_cantor.py`
- `node --test tests/*.test.js`

Licencia: `AGPL-3.0-or-later` — Pedro Sordo Martínez (`amurlaniakea@gmail.com`).
