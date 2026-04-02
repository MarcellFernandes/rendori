# API de taxas

Documentação do endpoint interno que busca as taxas de mercado.

---

## Endpoint

```
GET /api/taxas
```

Rota Next.js em `app/api/taxas/route.ts`. Configurada como `force-dynamic` — não é cacheada pelo Next.js, sempre busca dados frescos.

---

## Comportamento

1. O servidor faz uma requisição GET à BrasilAPI: `https://brasilapi.com.br/api/taxas/v1`
2. Parseia a resposta e extrai Selic, CDI e IPCA pelo campo `nome`
3. Calcula a Poupança: `Selic > 8,5% ? Selic × 0,70 : 6,17`
4. Retorna o JSON com `source: "api"`

Se a BrasilAPI estiver indisponível (timeout, erro de rede, resposta inválida), retorna valores de fallback com `source: "fallback"`.

---

## Resposta — sucesso

```json
{
  "selic": 14.75,
  "cdi": 14.65,
  "ipca": 4.83,
  "poupanca": 10.325,
  "source": "api",
  "fetchedAt": "2025-06-15T14:32:00.000Z"
}
```

## Resposta — fallback

```json
{
  "selic": 15.0,
  "cdi": 14.9,
  "ipca": 4.5,
  "poupanca": 10.5,
  "source": "fallback",
  "fetchedAt": "2025-06-15T14:32:00.000Z"
}
```

---

## Campos

| Campo | Tipo | Descrição |
|---|---|---|
| `selic` | `number` | Taxa Selic em % a.a. |
| `cdi` | `number` | CDI em % a.a. (= Selic − 0,10%) |
| `ipca` | `number` | IPCA acumulado em 12 meses em % a.a. |
| `poupanca` | `number` | Rendimento anual da poupança em % a.a. |
| `source` | `"api" \| "fallback"` | Origem dos dados |
| `fetchedAt` | `string` | ISO 8601 — momento da busca |

---

## Indicadores visuais

O frontend exibe a origem das taxas de duas formas:

- **Barra de taxas** (header): pílulas com bolinha verde (API) ou vermelha (fallback) para cada taxa
- **Painel de taxas**: badge **API** (verde) ou **Estimado** (âmbar) em cada linha

---

## Valores de fallback

Os valores de fallback foram definidos como referência conservadora próxima dos valores históricos de 2025:

| Taxa | Fallback |
|---|---|
| Selic | 15,0% a.a. |
| CDI | 14,9% a.a. |
| IPCA | 4,5% a.a. |
| Poupança | 10,5% a.a. |

---

## BrasilAPI

API pública, gratuita e sem autenticação. Dados provenientes do Banco Central do Brasil.

Documentação: `https://brasilapi.com.br/docs#tag/Taxas`
