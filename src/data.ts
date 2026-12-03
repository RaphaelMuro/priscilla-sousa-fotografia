const f = (n: string) => `fotos/f${n}.jpg`

export const contato = {
  whatsapp:
    'https://api.whatsapp.com/send?phone=5537991287763&text=Ol%C3%A1%20Pri%2C%20vi%20seu%20site%20e%20quero%20saber%20mais%20sobre%20os%20ensaios.',
  telefone: '(37) 9 9128-7763',
  email: 'prisousafotografia@gmail.com',
  instagram: 'https://instagram.com/prisousafotografia',
  facebook: 'https://facebook.com/priasousafotografia',
  youtube: 'https://youtube.com/channel/UCtS5kHdR6GuCqkjpLb9Mpbw',
  endereco: 'Av. das Embaúbas, 1931 · Jardim das Acácias',
  cidade: 'Divinópolis – MG',
  horario: 'Segunda a sexta, das 9h às 17h · com agendamento',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Priscilla+Sousa+Fotografia+Divin%C3%B3polis',
}

export const parallaxImages = [
  { src: f('09'), alt: 'Casal deitado de mãos na barriga, ensaio gestante em tons de branco' },
  { src: f('04'), alt: 'Família correndo de mãos dadas, em preto e branco' },
  { src: f('11'), alt: 'Bebê sorrindo ao lado do bolo no smash the cake' },
  { src: f('10'), alt: 'Pais beijando a filha no colo' },
  { src: f('14'), alt: 'Mulher sorrindo entre balões prateados, ensaio feminino' },
  { src: f('13'), alt: 'Mulher mostrando as mãos pintadas de tinta colorida' },
  { src: f('03'), alt: 'Família abraçada sorrindo em estúdio' },
]

export const ensaios = [
  {
    nome: 'Gestante',
    texto: 'A espera, a barriga crescendo, o casal que já é família. Um ensaio sem pressa, para guardar o tamanho desse amor.',
    img: f('09'),
    alt: 'Casal com as mãos na barriga da gestante',
  },
  {
    nome: 'Parto & Newborn',
    texto: 'O primeiro choro, as primeiras mãos. Acompanho a chegada com discrição e respeito pelo tempo de vocês.',
    img: f('02'),
    alt: 'Recém-nascido nas mãos da equipe médica, em preto e branco',
  },
  {
    nome: 'Família',
    texto: 'Gente correndo, rindo, de mãos dadas. Fotos que parecem com vocês num domingo qualquer em casa.',
    img: f('04'),
    alt: 'Família correndo de mãos dadas no jardim',
  },
  {
    nome: 'Infantil & Smash the cake',
    texto: 'Paciência, brincadeira e tempo para a criança ser criança. A foto boa acontece quando ela esquece da câmera.',
    img: f('11'),
    alt: 'Bebê sentado ao lado do bolo, sorrindo',
  },
  {
    nome: 'Ensaio feminino',
    texto: 'Um tempo só seu, para se ver bonita com outros olhos. Eu cuido das poses; você só precisa estar à vontade.',
    img: f('15'),
    alt: 'Mulher deitada em lençóis brancos, ensaio feminino',
  },
  {
    nome: 'Batizados & festas',
    texto: 'Os detalhes da decoração e os abraços que acontecem no meio da festa, quando ninguém está posando.',
    img: f('07'),
    alt: 'Pais e filhos sorrindo em festa infantil colorida',
  },
  {
    nome: 'Posicionamento de imagem',
    texto: 'Retratos profissionais que mostram quem você é. Ajudo desde a roupa e a maquiagem até a locação.',
    img: f('13'),
    alt: 'Retrato de mulher sorrindo com as mãos pintadas',
  },
]

export const etapas = [
  {
    titulo: 'A conversa',
    texto: 'Antes de tudo a gente conversa: o que vestir, o cenário, o que é importante para vocês lembrarem daqui a vinte anos.',
    img: f('16'),
    alt: 'Priscilla sentada no estúdio',
  },
  {
    titulo: 'O ensaio',
    texto: 'No estúdio, com vários ambientes e no tempo de cada um. Muitos clientes dizem que se sentiram em casa.',
    img: f('12'),
    alt: 'Mãe e filhos deitados rindo na cama do estúdio',
  },
  {
    titulo: 'A entrega',
    texto: 'As fotos chegam numa caixa com laço, cartão e um perfume que quase todo mundo comenta quando abre.',
    img: f('18'),
    alt: 'Priscilla sorrindo com um cartão nas mãos',
  },
]

export const depoimentos = [
  {
    nome: 'Fernanda Vilaça',
    texto: 'Eu não conseguia me ver bonita... você teve uma sensibilidade incrível e conseguiu capturar toda a felicidade e emoção que nós sentimos no momento.',
  },
  {
    nome: 'Júlia Melo',
    texto: 'Trabalhar com criança nunca é só apertar o botão… tem muito cuidado, empatia, corre corre, brincadeira. Você foi linda e teu trabalho mais lindo ainda!',
  },
  {
    nome: 'Larissa Azevedo',
    texto: 'Muito obrigada por registrar esse momento de uma forma tão serena... Local muito aconchegante, trabalho extremamente delicado e o atendimento perfeito!',
  },
  {
    nome: 'Bárbara & Bruno',
    texto: 'Você conseguiu capturar pelas lentes da sua câmera todos os sentimentos que eu e o Bruno sentimos um pelo outro. Vejo as fotos e sinto só amor e gratidão!',
  },
  {
    nome: 'Kyara Fonseca',
    texto: 'A embalagem cheirosa, com laço, cartão agradecendo... Tudo isso deixa uma marquinha muito especial nas nossas lembranças. Obrigada por eternizar nossos momentos!',
  },
  {
    nome: 'Leo, Lorraine e Matias',
    texto: 'Da espontaneidade das fotos, por transmitir nosso dia a dia, por registrar um carinho diário que daqui uns anos vamos poder reviver com muito mais amor.',
  },
  {
    nome: 'Juliana Santana',
    texto: 'Vão ser essas fotos que vão nos fazer lembrar o quão linda foi a espera e a chegada dele!',
  },
  {
    nome: 'Talita Ribeiro',
    texto: 'E eu que nem queria foto! Estou aqui apaixonada pelo seu trabalho. Amei cada detalhe.',
  },
]

export const galeria = [
  { src: f('12'), alt: 'Mãe e filhos rindo deitados na cama', w: 3, h: 2 },
  { src: f('06'), alt: 'Três retratos de gestante em preto e branco', w: 16, h: 9 },
  { src: f('10'), alt: 'Pais beijando a filha', w: 3, h: 2 },
  { src: f('05'), alt: 'Batizado: igreja, bebê e família', w: 16, h: 9 },
  { src: f('01'), alt: 'Mãos dadas contra o pôr do sol', w: 3, h: 2 },
  { src: f('14'), alt: 'Ensaio feminino entre balões prateados', w: 3, h: 2 },
  { src: f('08'), alt: 'Gestante com o filho, em preto e branco', w: 16, h: 9 },
  { src: f('03'), alt: 'Três gerações abraçadas', w: 3, h: 2 },
  { src: f('15'), alt: 'Ensaio feminino em lençóis brancos', w: 3, h: 2 },
  { src: f('02'), alt: 'Primeiro momento do recém-nascido', w: 3, h: 2 },
]
