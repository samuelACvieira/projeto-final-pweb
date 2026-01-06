const express = require('express');
const { default: mongoose } = require('mongoose');
const moongose = require('mongoose')
const app = express()
app.use(express.json())
const port = 5500
const cors = require('cors');
app.use(cors());


//conectando ao banco de dados online
mongoose.connect('mongodb+srv://binajessi28_db_user:wbLrabu6Pb687p0d@restaurant-api.tvu58fz.mongodb.net/?appName=restaurant-api')
  .then(() => console.log('Connected!'));

  //criando modelo
const Reserva = mongoose.model( 'Reserva', {
    nome: String,
    qtde: Number,
    data: Date,
    hora: String,
    area: String,
})

  // monstrando em tela
app.get('/', async (req, res) => {
    const reserva = await Reserva.find()
    res.send (reserva)
})

// excluindo um dado a partir de uma info
app.delete('/:id', async (req, res) => {
    const reserva = await Reserva.findByIdAndDelete(req.params.id)
    return res.send(reserva)
})

app.put('/:id', async (req, res) => {
  const reserva = await Reserva.findByIdAndUpdate(req.params.id, req.body,
    {new: true}
  );

  res.json(reserva)
}) 

// Recebendo dados no modelo criado anteriormente.
app.post('/', async (req, res) => {
    const reserva = new Reserva({
        nome: req.body.nome,
        qtde: req.body.qtde,
        data: req.body.data,
        hora: req.body.hora,
        area: req.body.area,
    })


    //Salvando dados

    await reserva.save()
    res.send(reserva)

})
//-------------------------------------

//mandabndo as informações preenchidas no banco de dados para o front en
app.get('/', async (req, res) => {
  const reservas = await Reserva.find();
  res.json(reservas);
});

app.post('/', async (req, res) => {
  const reserva = new Reserva(req.body);
  await reserva.save();
  res.json(reserva);
});

app.delete('/:id', async (req, res) => {
  await Reserva.findByIdAndDelete(req.params.id);
  res.json({ mensagem: 'Reserva excluída' });
});

app.listen(3000, () => {
  console.log('API rodando na porta 3000');
});


//----------------------------------------


app.listen(port, () => {
    console.log('Rodando...')
})