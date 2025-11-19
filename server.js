const express = require('express');
const QRCode = require('qrcode');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ======= ROTAS =======

// Documentação da API
app.get('/', (req, res) => {
  res.json({
    message: 'QR Code Generator API',
    version: '1.0.0',
    description: 'Gere QR Codes personalizáveis com cores, tamanhos e níveis de correção de erro',
    endpoints: {
      'POST /api/generate': 'Gerar QR Code (retorna base64)',
      'POST /api/generate/image': 'Gerar QR Code como imagem PNG',
      'GET /api/generate?text=URL': 'Gerar QR Code via GET com query params (recomendado para URLs)',
      'GET /api/generate/:text': 'Gerar QR Code via GET com path param (para textos simples)',
      'POST /api/batch': 'Gerar múltiplos QR Codes',
      'POST /api/wifi': 'Gerar QR Code para WiFi',
      'POST /api/vcard': 'Gerar QR Code para contato (vCard)'
    },
    examples: {
      basic: {
        endpoint: '/api/generate',
        method: 'POST',
        body: {
          text: 'https://github.com'
        }
      },
      advanced: {
        endpoint: '/api/generate',
        method: 'POST',
        body: {
          text: 'https://github.com',
          options: {
            width: 500,
            color: {
              dark: '#000000',
              light: '#FFFFFF'
            },
            errorCorrectionLevel: 'H'
          }
        }
      }
    }
  });
});

// Gerar QR Code (retorna base64)
app.post('/api/generate', async (req, res) => {
  try {
    const { text, options = {} } = req.body;

    if (!text) {
      return res.status(400).json({ 
        error: 'O campo "text" é obrigatório' 
      });
    }

    // Opções padrão
    const qrOptions = {
      width: options.width || 300,
      margin: options.margin || 1,
      errorCorrectionLevel: options.errorCorrectionLevel || 'M',
      type: 'image/png',
      quality: 1,
      color: {
        dark: options.color?.dark || '#000000',
        light: options.color?.light || '#FFFFFF'
      }
    };

    // Gerar QR Code
    const qrCode = await QRCode.toDataURL(text, qrOptions);

    res.json({
      success: true,
      qrCode: qrCode,
      text: text,
      options: qrOptions
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Erro ao gerar QR Code',
      message: error.message 
    });
  }
});

// Gerar QR Code como imagem PNG
app.post('/api/generate/image', async (req, res) => {
  try {
    const { text, options = {} } = req.body;

    if (!text) {
      return res.status(400).json({ 
        error: 'O campo "text" é obrigatório' 
      });
    }

    const qrOptions = {
      width: options.width || 300,
      margin: options.margin || 1,
      errorCorrectionLevel: options.errorCorrectionLevel || 'M',
      type: 'image/png',
      color: {
        dark: options.color?.dark || '#000000',
        light: options.color?.light || '#FFFFFF'
      }
    };

    // Gerar QR Code como buffer
    const qrBuffer = await QRCode.toBuffer(text, qrOptions);

    // Enviar como imagem
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Content-Disposition', `inline; filename="qrcode.png"`);
    res.send(qrBuffer);

  } catch (error) {
    res.status(500).json({ 
      error: 'Erro ao gerar QR Code',
      message: error.message 
    });
  }
});

// Gerar QR Code via GET com query parameters (recomendado para URLs)
app.get('/api/generate', async (req, res) => {
  try {
    const text = req.query.text;

    if (!text) {
      return res.status(400).json({
        error: 'O parâmetro "text" é obrigatório',
        example: '/api/generate?text=https://github.com&width=400'
      });
    }

    const width = parseInt(req.query.width) || 300;
    const dark = req.query.dark || '#000000';
    const light = req.query.light || '#FFFFFF';
    const format = req.query.format || 'png'; // png ou json

    const qrOptions = {
      width: width,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: dark,
        light: light
      }
    };

    if (format === 'json') {
      // Retornar como base64
      const qrCode = await QRCode.toDataURL(text, qrOptions);
      res.json({
        success: true,
        qrCode: qrCode,
        text: text
      });
    } else {
      // Retornar como imagem
      const qrBuffer = await QRCode.toBuffer(text, qrOptions);
      res.setHeader('Content-Type', 'image/png');
      res.send(qrBuffer);
    }

  } catch (error) {
    res.status(500).json({
      error: 'Erro ao gerar QR Code',
      message: error.message
    });
  }
});

// Gerar QR Code via GET com path parameter (para textos simples)
app.get('/api/generate/:text', async (req, res) => {
  try {
    const { text } = req.params;
    const width = parseInt(req.query.width) || 300;
    const dark = req.query.dark || '#000000';
    const light = req.query.light || '#FFFFFF';
    const format = req.query.format || 'png'; // png ou json

    const qrOptions = {
      width: width,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: dark,
        light: light
      }
    };

    if (format === 'json') {
      // Retornar como base64
      const qrCode = await QRCode.toDataURL(text, qrOptions);
      res.json({
        success: true,
        qrCode: qrCode,
        text: decodeURIComponent(text)
      });
    } else {
      // Retornar como imagem
      const qrBuffer = await QRCode.toBuffer(text, qrOptions);
      res.setHeader('Content-Type', 'image/png');
      res.send(qrBuffer);
    }

  } catch (error) {
    res.status(500).json({
      error: 'Erro ao gerar QR Code',
      message: error.message
    });
  }
});

// Gerar múltiplos QR Codes
app.post('/api/batch', async (req, res) => {
  try {
    const { texts, options = {} } = req.body;

    if (!texts || !Array.isArray(texts) || texts.length === 0) {
      return res.status(400).json({ 
        error: 'O campo "texts" deve ser um array com pelo menos um item' 
      });
    }

    if (texts.length > 10) {
      return res.status(400).json({ 
        error: 'Máximo de 10 QR Codes por requisição' 
      });
    }

    const qrOptions = {
      width: options.width || 300,
      margin: options.margin || 1,
      errorCorrectionLevel: options.errorCorrectionLevel || 'M',
      type: 'image/png',
      color: {
        dark: options.color?.dark || '#000000',
        light: options.color?.light || '#FFFFFF'
      }
    };

    // Gerar todos os QR Codes
    const qrCodes = await Promise.all(
      texts.map(async (text) => {
        const qrCode = await QRCode.toDataURL(text, qrOptions);
        return {
          text: text,
          qrCode: qrCode
        };
      })
    );

    res.json({
      success: true,
      total: qrCodes.length,
      qrCodes: qrCodes,
      options: qrOptions
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Erro ao gerar QR Codes',
      message: error.message 
    });
  }
});

// Gerar QR Code para WiFi
app.post('/api/wifi', async (req, res) => {
  try {
    const { ssid, password, encryption = 'WPA', hidden = false, options = {} } = req.body;

    if (!ssid || !password) {
      return res.status(400).json({ 
        error: 'SSID e senha são obrigatórios' 
      });
    }

    // Formato WiFi: WIFI:T:WPA;S:myssid;P:mypassword;H:false;
    const wifiString = `WIFI:T:${encryption};S:${ssid};P:${password};H:${hidden};`;

    const qrOptions = {
      width: options.width || 300,
      margin: options.margin || 1,
      errorCorrectionLevel: 'H',
      type: 'image/png',
      color: {
        dark: options.color?.dark || '#000000',
        light: options.color?.light || '#FFFFFF'
      }
    };

    const qrCode = await QRCode.toDataURL(wifiString, qrOptions);

    res.json({
      success: true,
      qrCode: qrCode,
      wifi: {
        ssid: ssid,
        encryption: encryption,
        hidden: hidden
      }
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Erro ao gerar QR Code WiFi',
      message: error.message 
    });
  }
});

// Gerar QR Code para vCard (contato)
app.post('/api/vcard', async (req, res) => {
  try {
    const { name, phone, email, organization, website, options = {} } = req.body;

    if (!name) {
      return res.status(400).json({ 
        error: 'Nome é obrigatório' 
      });
    }

    // Formato vCard
    let vcard = 'BEGIN:VCARD\n';
    vcard += 'VERSION:3.0\n';
    vcard += `FN:${name}\n`;
    if (phone) vcard += `TEL:${phone}\n`;
    if (email) vcard += `EMAIL:${email}\n`;
    if (organization) vcard += `ORG:${organization}\n`;
    if (website) vcard += `URL:${website}\n`;
    vcard += 'END:VCARD';

    const qrOptions = {
      width: options.width || 300,
      margin: options.margin || 1,
      errorCorrectionLevel: 'H',
      type: 'image/png',
      color: {
        dark: options.color?.dark || '#000000',
        light: options.color?.light || '#FFFFFF'
      }
    };

    const qrCode = await QRCode.toDataURL(vcard, qrOptions);

    res.json({
      success: true,
      qrCode: qrCode,
      contact: {
        name,
        phone,
        email,
        organization,
        website
      }
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Erro ao gerar QR Code vCard',
      message: error.message 
    });
  }
});

// ======= INICIALIZAÇÃO =======

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📱 QR Code Generator disponível em http://localhost:${PORT}`);
});
