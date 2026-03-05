# MEMÓRIA — MARCOS LOPES VIEIRA — 05/03/2026

**Conversa:** Análise de correlação entre duplicatas, instrumentos de protesto e NF-e nº 27492 emitida pela Coopercitrus
**Data:** 05/03/2026
**Projeto:** Processo 5068713-59.2025.8.13.0702 — Coopercitrus × Marcos Lopes Vieira
**Status:** CONCLUÍDO

---

## O QUE FOI SOLICITADO
Gustavo solicitou análise de correlação entre os documentos juntados ao processo: duplicatas emitidas pela Coopercitrus, instrumentos de protesto lavrados pelo 1º Tabelionato de Uberlândia e o DANFE (NF-e nº 000027492), verificando se os títulos protestados correspondem formalmente às faturas lançadas na nota fiscal.

---

## O QUE FOI PRODUZIDO
- Análise de correlação completa entre 7 documentos (5 duplicatas/protestos + 1 DANFE)
- Mapeamento cruzado: emitente, destinatário, valores, datas, numeração de faturas e duplicatas
- Identificação de vício formal: divergência entre número de fatura na NF-e e número de fatura nas duplicatas
- Conclusão jurídica com fundamento na Lei 5.474/1968, art. 2º, §1º
- Resposta sobre direito do terceiro interessado acessar chave NF-e na SEFAZ (consulta pública)

---

## DADOS E INFORMAÇÕES LEVANTADAS

### NF-e / DANFE
- Número NF-e: 000027492 / Série 001
- Emitente: COOPERCITRUS — CNPJ 45.236.791/0209-74
- Destinatário: MARCOS LOPES VIEIRA — CPF 232.391.401-44
- Propriedade: FAZENDA LONDRINA — Município: Tupaciguara/MG
- Data emissão: 03/07/2024
- Valor total NF: R$ 8.640,01
- Chave de acesso: 31240745236791020974550010000274921551978762

### Faturas lançadas na NF-e
| Parcela | Nº Fatura NF-e | Valor | Vencimento |
|---------|---------------|-------|------------|
| 001 | 0099265323-001 | R$ 1.728,00 | 02/08/2024 |
| 002 | 0099265323-002 | R$ 1.728,00 | 01/09/2024 |
| 003 | 0099265323-003 | R$ 1.728,00 | 01/10/2024 |
| 004 | 0099265323-004 | R$ 1.728,00 | 31/10/2024 |
| 005 | 0099265323-005 | R$ 1.728,01 | 30/11/2024 |

### Duplicatas (títulos emitidos)
| Nº Fatura/Duplicata | Valor | Vencimento |
|--------------------|-------|------------|
| 9014850934/3 | R$ 1.728,00 | 01/10/2024 |
| 9014850934/4 | R$ 1.728,00 | 31/10/2024 |
| 9014850934/5 | R$ 1.728,01 | 30/11/2024 |

### Instrumentos de Protesto — 1º Tabelionato de Uberlândia
| Nº Documento | Vencimento | Valor | Livro/Folha | Protocolo |
|-------------|-----------|-------|-------------|----------|
| 0148509343 | 01/10/2024 | R$ 1.728,00 | 9579/256 | 181684-23/09/2025 |
| 0148509344 | 31/10/2024 | R$ 1.728,00 | 9579/257 | 181685-23/09/2025 |
| 0148509345 | 30/11/2024 | R$ 1.728,01 | 9579/258 | 181686-23/09/2025 |

### Observação sobre parcelas não protestadas
- As parcelas 001 (venc. 02/08/2024) e 002 (venc. 01/09/2024) NÃO constam nos instrumentos de protesto — verificar se foram pagas ou cobradas por outra via.

---

## VÍCIO FORMAL IDENTIFICADO — PONTO CENTRAL

**Divergência de numeração entre fatura da NF-e e fatura das duplicatas:**
- NF-e registra faturas como: `0099265323-003`, `0099265323-004`, `0099265323-005`
- Duplicatas registram: `9014850934/3`, `9014850934/4`, `9014850934/5`
- O número `9014850934` é "nosso número" do ERP interno da Coopercitrus, não o número de fatura da NF-e
- Viola o art. 2º, §1º, Lei 5.474/1968 (correspondência obrigatória fatura ↔ duplicata)

**Correlação material existe** (mesmas partes, mesmos valores, mesmas datas), mas **correlação formal é defeituosa** (numeração divergente).

---

## ANÁLISE SOBRE ACESSO TERCEIRO À SEFAZ
- Qualquer terceiro interessado pode consultar NF-e pela chave de acesso (consulta pública, gratuita, sem cadastro)
- Portal Nacional: https://www.nfe.fazenda.gov.br
- Portal SEFAZ-MG: https://nfe.fazenda.mg.gov.br
- Consulta permite verificar: validade, situação (autorizada/cancelada), dados de cobrança no bloco `<cobr><dup>` do XML

---

## DECISÕES TOMADAS
- Vício formal da duplicata (divergência numérica fatura ↔ título) é argumento válido para embargos
- Recomendado verificar XML completo da NF-e via SEFAZ para confirmar se bloco `<cobr>` traz número `9014850934` ou `0099265323`
- Resultado da consulta SEFAZ determinará qual numeração foi declarada ao Fisco e a prova do vínculo

---

## PENDÊNCIAS / PRÓXIMOS PASSOS
- [ ] Consultar XML completo da NF-e 000027492 pela chave 31240745236791020974550010000274921551978762 na SEFAZ-MG
- [ ] Verificar bloco `<cobr><dup>` no XML para confirmar numeração oficial das duplicatas
- [ ] Apurar situação das parcelas 001 e 002 (pagas? cobradas por outra via?)
- [ ] Elaborar peça de impugnação/embargos com fundamento no vício formal identificado
- [ ] Avaliar cabimento de sustação de protesto (parcelas 3, 4 e 5 — Livro 9579, Fls. 256-258)

---

## PALAVRAS-CHAVE
Coopercitrus, Marcos Lopes Vieira, CPF 232.391.401-44, CNPJ 45.236.791/0209-74, duplicata mercantil, NF-e 000027492, chave acesso NFe, 31240745236791020974550010000274921551978762, fatura 0099265323, nosso número 9014850934, protesto Uberlândia, 1º Tabelionato, Livro 9579, Lei 5474/1968, vício formal, correlação duplicata fatura, SEFAZ-MG, Fazenda Londrina, Tupaciguara, processo 5068713-59.2025.8.13.0702, embargos execução, sustação protesto