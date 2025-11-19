# 📱 QR Code Generator API

API REST para gerar QR Codes personalizáveis com suporte para cores, tamanhos e formatos especiais (WiFi, vCard).

## 🚀 Funcionalidades

- ✅ **Interface Web Intuitiva** - Gere QR Codes sem código
- ✅ Geração de QR Codes simples
- ✅ Personalização de cores (frente e fundo)
- ✅ Tamanhos customizáveis
- ✅ Níveis de correção de erro (L, M, Q, H)
- ✅ QR Code para WiFi
- ✅ QR Code para contatos (vCard)
- ✅ Geração em lote (até 10 por vez)
- ✅ Retorno em base64 ou PNG
- ✅ API GET e POST

## 📦 Tecnologias

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **qrcode** - Biblioteca para geração de QR Codes
- **Sharp** - Processamento de imagens

## 🛠️ Instalação

```bash
# Clone o repositório
git clone https://github.com/SantanaDev0/qr-code-generator.git


# Entre no diretório
cd qr-code-generator

# Instale as dependências
npm install

# Inicie o servidor
npm start
```

## 🔧 Configuração

Crie um arquivo `.env`:

```env
PORT=3000
```

## 🌐 Interface Web

Após iniciar o servidor, acesse a interface web em:

```
http://localhost:3000
```

A interface oferece 4 modos de geração:

1. **QR Simples** - Cole qualquer URL ou texto e gere instantaneamente
2. **Personalizado** - Escolha cores customizadas para seu QR Code
3. **WiFi** - Gere QR Codes para compartilhar WiFi automaticamente
4. **Contato** - Crie cartões de visita digitais (vCard)

**Funcionalidades da Interface:**
- ✨ Interface moderna e responsiva
- 🎨 Preview em tempo real
- 💾 Download direto do QR Code
- 📱 Funciona em desktop e mobile
- 🚀 Sem necessidade de código

## 📚 Endpoints da API

### `POST /api/generate`
Gera um QR Code e retorna em base64

**Body:**
```json
{
  "text": "https://github.com",
  "options": {
    "width": 500,
    "margin": 2,
    "errorCorrectionLevel": "H",
    "color": {
      "dark": "#000000",
      "light": "#FFFFFF"
    }
  }
}
```

**Resposta:**
```json
{
  "success": true,
  "qrCode": "data:image/png;base64,iVBORw0KGg...",
  "text": "https://github.com",
  "options": {...}
}
```

### `POST /api/generate/image`
Gera um QR Code e retorna como imagem PNG direta

**Body:** (mesmo do endpoint acima)

**Resposta:** Imagem PNG

### `GET /api/generate` (com query parameters)
Método rápido via GET - **Recomendado para URLs**

Use este método quando quiser gerar QR Codes via GET com URLs completas, pois não há conflito com caracteres especiais.

**Exemplo:**
```
GET /api/generate?text=https://github.com&width=400&dark=#FF0000&format=json
```

**Query Parameters:**
- `text` - **Obrigatório** - O texto ou URL para gerar o QR Code
- `width` - Largura do QR Code (default: 300)
- `dark` - Cor escura em hex (default: #000000)
- `light` - Cor clara em hex (default: #FFFFFF)
- `format` - `png` ou `json` (default: png)

### `GET /api/generate/:text`
Método rápido via GET com path parameter - **Para textos simples**

Use este método para textos simples (sem caracteres especiais). Para URLs, prefira o método acima.

**Exemplo:**
```
GET /api/generate/OlaMundo?width=400&dark=#FF0000&format=json
```

**Nota:** Se precisar usar URLs, você deve codificá-las:
```
GET /api/generate/https%3A%2F%2Fgithub.com?width=400
```

**Query Parameters:**
- `width` - Largura do QR Code (default: 300)
- `dark` - Cor escura em hex (default: #000000)
- `light` - Cor clara em hex (default: #FFFFFF)
- `format` - `png` ou `json` (default: png)

### `POST /api/batch`
Gera múltiplos QR Codes de uma vez (máximo 10)

**Body:**
```json
{
  "texts": [
    "https://github.com",
    "https://linkedin.com",
    "https://twitter.com"
  ],
  "options": {
    "width": 300
  }
}
```

**Resposta:**
```json
{
  "success": true,
  "total": 3,
  "qrCodes": [
    {
      "text": "https://github.com",
      "qrCode": "data:image/png;base64,..."
    },
    ...
  ]
}
```

### `POST /api/wifi`
Gera QR Code para conexão WiFi

**Body:**
```json
{
  "ssid": "MinhaRedeWiFi",
  "password": "minhasenha123",
  "encryption": "WPA",
  "hidden": false,
  "options": {
    "width": 400
  }
}
```

**Tipos de encryption:** `WPA`, `WEP`, `nopass`

**Resposta:**
```json
{
  "success": true,
  "qrCode": "data:image/png;base64,...",
  "wifi": {
    "ssid": "MinhaRedeWiFi",
    "encryption": "WPA",
    "hidden": false
  }
}
```

### `POST /api/vcard`
Gera QR Code para contato (vCard)

**Body:**
```json
{
  "name": "João Silva",
  "phone": "+5531999887766",
  "email": "joao@email.com",
  "organization": "Minha Empresa",
  "website": "https://meusite.com",
  "options": {
    "width": 400
  }
}
```

**Resposta:**
```json
{
  "success": true,
  "qrCode": "data:image/png;base64,...",
  "contact": {
    "name": "João Silva",
    "phone": "+5531999887766",
    "email": "joao@email.com",
    "organization": "Minha Empresa",
    "website": "https://meusite.com"
  }
}
```

## 🔀 Quando usar cada método GET?

| Cenário | Método Recomendado | Exemplo |
|---------|-------------------|---------|
| URLs completas | `GET /api/generate?text=URL` | `/api/generate?text=https://github.com` |
| Textos simples | `GET /api/generate/:text` | `/api/generate/OlaMundo` |
| Textos com espaços | `GET /api/generate?text=TEXT` | `/api/generate?text=Hello%20World` |
| Necessita parâmetros | Qualquer método GET | Adicione `&width=400&dark=#FF0000` |

**Resumo:**
- ✅ **Use query params** (`?text=`) para URLs e textos complexos
- ✅ **Use path params** (`/:text`) apenas para textos simples sem caracteres especiais
- ⚠️ **URLs no path** precisam ser codificadas (`https%3A%2F%2F...`)

## 🎨 Opções de Personalização

### Tamanho (width)
- Valores: 100 - 2000 pixels
- Padrão: 300

### Margem (margin)
- Valores: 0 - 10
- Padrão: 1

### Nível de Correção de Erro (errorCorrectionLevel)
- **L** (Low) - ~7% de correção
- **M** (Medium) - ~15% de correção (padrão)
- **Q** (Quartile) - ~25% de correção
- **H** (High) - ~30% de correção

### Cores
```json
{
  "color": {
    "dark": "#000000",   // Cor dos pontos do QR
    "light": "#FFFFFF"   // Cor do fundo
  }
}
```

## 🎯 Exemplos de Uso

### JavaScript (Fetch)
```javascript
// Gerar QR Code via POST (completo)
fetch('http://localhost:3000/api/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    text: 'https://github.com',
    options: {
      width: 400,
      color: {
        dark: '#0066FF',
        light: '#FFFFFF'
      }
    }
  })
})
.then(res => res.json())
.then(data => {
  // data.qrCode contém a imagem em base64
  document.getElementById('qr').src = data.qrCode;
});

// Gerar QR Code via GET (método rápido para URLs)
const url = 'https://github.com';
const width = 400;
fetch(`http://localhost:3000/api/generate?text=${encodeURIComponent(url)}&width=${width}&format=json`)
  .then(res => res.json())
  .then(data => {
    document.getElementById('qr').src = data.qrCode;
  });

// Ou para receber diretamente como imagem PNG
const imgUrl = `http://localhost:3000/api/generate?text=${encodeURIComponent('https://github.com')}&width=400`;
document.getElementById('qr').src = imgUrl;

// Gerar QR Code WiFi
fetch('http://localhost:3000/api/wifi', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    ssid: 'MinhaRede',
    password: 'senha123',
    encryption: 'WPA'
  })
})
.then(res => res.json())
.then(data => console.log(data));
```

### HTML
```html
<!DOCTYPE html>
<html>
<head>
  <title>QR Code Generator</title>
</head>
<body>
  <h1>Gerador de QR Code</h1>
  <input type="text" id="text" placeholder="Digite o texto">
  <button onclick="generateQR()">Gerar</button>
  <br><br>
  <img id="qrcode" alt="QR Code">

  <script>
    async function generateQR() {
      const text = document.getElementById('text').value;
      
      const response = await fetch('http://localhost:3000/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      
      const data = await response.json();
      document.getElementById('qrcode').src = data.qrCode;
    }
  </script>
</body>
</html>
```

### cURL
```bash
# Gerar QR Code básico
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{"text": "https://github.com"}'

# Gerar QR Code personalizado
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "text": "https://github.com",
    "options": {
      "width": 500,
      "color": {
        "dark": "#FF0000",
        "light": "#FFFF00"
      }
    }
  }'

# Baixar QR Code como imagem
curl -X POST http://localhost:3000/api/generate/image \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello World"}' \
  --output qrcode.png

# Método GET com query params (recomendado para URLs)
curl "http://localhost:3000/api/generate?text=https://github.com&width=400" \
  --output qrcode.png

# Método GET com query params retornando JSON
curl "http://localhost:3000/api/generate?text=https://github.com&format=json"

# Método GET com path param (para textos simples)
curl "http://localhost:3000/api/generate/OlaMundo?width=400" \
  --output qrcode.png

# Método GET com path param usando URL codificada
curl "http://localhost:3000/api/generate/https%3A%2F%2Fgithub.com?width=400" \
  --output qrcode.png
```

## 📱 Casos de Uso

### 1. Link de Website
```json
{
  "text": "https://meusite.com"
}
```

### 2. Compartilhar WiFi
```json
{
  "ssid": "Casa",
  "password": "senha123",
  "encryption": "WPA"
}
```

### 3. Cartão de Visita Digital
```json
{
  "name": "João Silva",
  "phone": "+5531999887766",
  "email": "joao@email.com",
  "organization": "Empresa XYZ"
}
```

### 4. Pagamento PIX
```json
{
  "text": "00020126580014br.gov.bcb.pix..."
}
```

### 5. Localização GPS
```json
{
  "text": "geo:-19.9191,-43.9386"
}
```

## 🔒 Limites

- Máximo de 10 QR Codes por requisição em lote
- Tamanho máximo do texto: 4296 caracteres (depende do nível de correção)
- Tamanho máximo da imagem: 2000x2000 pixels

## 📄 Licença

MIT

## 👨‍💻 Autor

Desenvolvido por SantanaDev

---

⭐ Se este projeto foi útil, considere dar uma estrela!
