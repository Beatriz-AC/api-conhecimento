require('dotenv').config();

const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;


app.use(express.json());



const topicosRoutes = require('./src/routes/topicos.routes');
app.use('/topicos', topicosRoutes);


const questoesRoutes = require('./src/routes/questaos.routes');
app.use('/questoes', questoesRoutes);



app.get('/', (req, res) => {
  res.json({
    mensagem: 'API de Tópicos e Questões com PostgreSQL',
    versao: '1.0',
    ambiente: process.env.NODE_ENV || 'development',
    banco: 'PostgreSQL',
    endpoints: {
      topicos: '/topicos',
      questoes: '/questoes'
    }
  });
});



app.listen(PORT, () => {
  console.log('='.repeat(70));
  console.log('🚀 Servidor rodando com sucesso!');
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`💾 Banco: PostgreSQL (${process.env.DB_NAME})`);
  console.log(`🌍 Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log('');
  console.log('📌 Endpoints disponíveis:');
  console.log('      Tópicos: /topicos');
  console.log('      Questões: /questoes');
  console.log('='.repeat(70));
});