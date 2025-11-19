# 📋 Guia de Testes - QR Code Generator

## 🌐 Teste 0 - Interface Web (Mais Fácil!)

### Método Recomendado para Usuários

1. Inicie o servidor: `npm start`
2. Abra o navegador em: `http://localhost:3000`
3. Você verá uma interface bonita com 4 abas:

**Aba 1 - QR Simples:**
- Cole uma URL (exemplo: `https://github.com`)
- Clique em "Gerar QR Code"
- O QR Code aparecerá instantaneamente
- Clique em "Baixar QR Code" para salvar

**Aba 2 - Personalizado:**
- Digite uma URL (exemplo: `https://www.youtube.com`)
- Escolha as cores (pontos e fundo)
- Defina o tamanho
- Clique em "Gerar QR Code Personalizado"

**Aba 3 - WiFi:**
- Digite o nome da sua rede WiFi
- Digite a senha
- Escolha o tipo de segurança (WPA/WPA2)
- Gere o QR Code
- Escaneie com celular para conectar automaticamente!

**Aba 4 - Contato (vCard):**
- Preencha seus dados (nome, telefone, email)
- Adicione empresa e website (opcional)
- Gere seu cartão de visita digital
- Compartilhe o QR Code!

---

## 🔌 Testes via API (Para Desenvolvedores)

### Teste 1 - Gerar QR Code Simples (GET)

**Método 1 - Query Parameters (Recomendado para URLs):**
```
http://localhost:3000/api/generate?text=https://github.com
```

**Método 2 - Path Parameter (Para textos simples):**
```
http://localhost:3000/api/generate/OlaMundo
```

**Método 3 - Path com URL codificada:**
```
http://localhost:3000/api/generate/https%3A%2F%2Fgithub.com
```

**Resultado:** Você verá uma imagem PNG do QR Code! Escaneie com seu celular e ele deve abrir o GitHub.

---

### Teste 2 - Gerar QR Code Personalizado (POST)

**Com Postman:**
1. Método: `POST`
2. URL: `http://localhost:3000/api/generate`
3. Headers: `Content-Type: application/json`
4. Body (raw/JSON):
```json
{
  "text": "https://www.youtube.com",
  "options": {
    "width": 500,
    "color": {
      "dark": "#FF0000",
      "light": "#FFFF00"
    }
  }
}
```

**Resposta:**
```json
{
  "success": true,
  "qrCode": "data:image/png;base64,iVBORw0KGg...",
  "text": "https://www.youtube.com",
  "options": {...}
}
```

**Com cURL:**
```bash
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
  }' \
  -o qrcode.json
```

---

### Teste 3 - QR Code para WiFi

**Com cURL:**
```bash
curl -X POST http://localhost:3000/api/wifi \
  -H "Content-Type: application/json" \
  -d '{
    "ssid": "MinhaRede",
    "password": "senha123",
    "encryption": "WPA"
  }' \
  -o wifi-qr.json
```

**Com Postman:**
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

**Resposta:** QR Code que conecta automaticamente no WiFi quando escaneado!

**Para testar:**
1. Gere o QR Code
2. Abra a resposta JSON e copie o campo `qrCode` (base64)
3. Cole em um visualizador de imagem base64 ou salve como imagem
4. Escaneie com a câmera do celular
5. O celular deve oferecer conectar no WiFi automaticamente

---

### Teste 4 - QR Code para Contato (vCard)

**Com cURL:**
```bash
curl -X POST http://localhost:3000/api/vcard \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "phone": "+5531999887766",
    "email": "joao@email.com",
    "organization": "Minha Empresa",
    "website": "https://meusite.com"
  }' \
  -o contato-qr.json
```

**Com Postman:**
```json
{
  "name": "João Silva",
  "phone": "+5531999887766",
  "email": "joao@email.com",
  "organization": "Empresa XYZ",
  "website": "https://minhaempresa.com",
  "options": {
    "width": 400
  }
}
```

**Para testar:**
1. Gere o QR Code
2. Escaneie com a câmera do celular
3. O celular deve oferecer adicionar o contato automaticamente

---

### Teste 5 - Gerar Múltiplos QR Codes (Lote)

**Com cURL:**
```bash
curl -X POST http://localhost:3000/api/batch \
  -H "Content-Type: application/json" \
  -d '{
    "texts": [
      "https://github.com",
      "https://linkedin.com",
      "https://twitter.com"
    ],
    "options": {
      "width": 300
    }
  }' \
  -o batch-qrcodes.json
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
    {
      "text": "https://linkedin.com",
      "qrCode": "data:image/png;base64,..."
    },
    {
      "text": "https://twitter.com",
      "qrCode": "data:image/png;base64,..."
    }
  ]
}
```

---

### Teste 6 - Baixar QR Code Diretamente como PNG

**Com cURL:**
```bash
# GET com query params
curl "http://localhost:3000/api/generate?text=https://github.com&width=400" \
  --output qrcode.png

# POST
curl -X POST http://localhost:3000/api/generate/image \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Hello World",
    "options": {
      "width": 500
    }
  }' \
  --output qrcode.png
```

**No Navegador:**
- Abra: `http://localhost:3000/api/generate?text=https://github.com&width=400`
- A imagem PNG será exibida/baixada diretamente

---

## ✅ Checklist de Testes

- [ ] Interface web carrega corretamente
- [ ] Aba "QR Simples" gera QR Code
- [ ] Aba "Personalizado" permite escolher cores
- [ ] Aba "WiFi" gera QR Code funcional
- [ ] Aba "Contato" gera vCard válido
- [ ] GET com query params funciona para URLs
- [ ] GET com path param funciona para textos
- [ ] POST retorna base64 corretamente
- [ ] Download de QR Code funciona
- [ ] QR Codes podem ser escaneados no celular
- [ ] WiFi QR Code conecta automaticamente
- [ ] vCard QR Code adiciona contato automaticamente

---

## 🐛 Problemas Comuns

**Erro: "Cannot GET /api/generate/https://github.com"**
- ✅ **Solução:** Use query params: `/api/generate?text=https://github.com`
- Ou codifique a URL: `/api/generate/https%3A%2F%2Fgithub.com`

**Erro: "CORS"**
- ✅ O servidor já tem CORS habilitado

**QR Code não escaneia no celular**
- ✅ Certifique-se que a imagem está nítida
- ✅ Aumente o tamanho (width) para 400-500px
- ✅ Use errorCorrectionLevel: "H" para melhor qualidade

**WiFi QR Code não conecta**
- ✅ Verifique se o tipo de encriptação está correto (WPA/WPA2)
- ✅ Certifique-se que a senha está correta
- ✅ Alguns celulares antigos podem não suportar WiFi QR Codes

---

## 📱 Como Escanear QR Codes

**iPhone (iOS 11+):**
1. Abra o app "Câmera"
2. Aponte para o QR Code
3. Toque na notificação que aparecer

**Android:**
1. Abra o app "Câmera" (ou Google Lens)
2. Aponte para o QR Code
3. Toque na notificação ou link que aparecer

**WhatsApp:**
1. Abra o WhatsApp
2. Toque nos 3 pontos > "Configurações" > "QR Code"
3. Toque em "Escanear código"

---

## 🎉 Pronto!

Agora você tem uma API completa de QR Codes com:
- ✅ Interface web intuitiva
- ✅ API REST completa
- ✅ Suporte para WiFi e vCard
- ✅ Personalização total
- ✅ Documentação completa

**Acesse:** `http://localhost:3000` e comece a gerar QR Codes!
