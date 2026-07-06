import {
  IconBrandGithubFilled,
  IconBrandLinkedinFilled,
  IconBrandWhatsappFilled,
  IconMailFilled,
} from "@tabler/icons-react"

export const profile = {
  name: "Felipe Schmitz",
  role: "Desenvolvedor Full Stack",
  tagline: "Construo interfaces acessíveis e produtos web bem-acabados.",
  location: "Porto Alegre, Brasil",
  email: "schmitz.felipe@gmail.com",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/felipeschmitz",
      icon: IconBrandGithubFilled,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/felipe-schmitz-1b349425/",
      icon: IconBrandLinkedinFilled,
    },
    {
      label: "Whatsapp",
      href: "https://wa.me/55519981227017",
      icon: IconBrandWhatsappFilled,
    },
    {
      label: "E-mail",
      href: "mailto:schmitz.felipe@gmail.com",
      icon: IconMailFilled,
    },
  ],
}

export const about = [
  "A tecnologia sempre fez parte da minha vida.",
  "Minha curiosidade começou cedo, quando tive contato com um computador pela primeira vez — em uma época em que o Windows ainda nem existia como conhecemos hoje. Quando ganhei meu primeiro PC, passei incontáveis horas explorando, desmontando, aprendendo e descobrindo como tudo funcionava. Foi ali que nasceu uma paixão que continua até hoje.",
  "Pouco tempo depois, comecei a criar páginas para a internet, quando a conexão ainda era discada e cada minuto online precisava ser bem aproveitado. Meu primeiro site era exatamente o que se esperava de um desenvolvedor iniciante daquela época: cheio de experimentos, códigos adaptados de outros sites, GIFs animados, links quebrados e muita vontade de aprender. Cada erro era uma oportunidade de descobrir algo novo.",
  "Com o passar dos anos, a curiosidade se transformou em conhecimento, e o hobby se tornou profissão. Trabalhei em diferentes projetos, desenvolvendo sites, sistemas web e soluções personalizadas, sempre buscando escrever código limpo, criar interfaces intuitivas e entregar aplicações confiáveis.",
  "Hoje continuo aprendendo todos os dias. A tecnologia evolui constantemente, e é justamente essa evolução que torna a área tão interessante para mim. Gosto de enfrentar novos desafios, estudar novas ferramentas e transformar ideias em soluções que realmente façam a diferença.",
  "Além da experiência técnica, valorizo o trabalho em equipe, a comunicação e a troca de conhecimento. Acredito que os melhores projetos são construídos por pessoas que colaboram, compartilham ideias e nunca deixam de aprender.",
]

export type SkillGroup = {
  category: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    category: "Engenharia de Software",
    items: [
      "Design Partners MVC",
      "Análise orientada a objetos",
      "Modelagem de dados",
      "Framework Scrum",
    ],
  },
  {
    category: "Linguagem de Programação",
    items: [
      "PHP OO",
      "Code Igniter PHP Framework",
      "CakePHP Framework",
      "Laravel Framework",
      "Ruby on Rails",
      "Python",
      "Django",
      "Javascript",
      "AJAX",
      "ReactJS",
      "VUEJS",
      "Web standards",
      "CSS",
      "(X)HTML",
    ],
  },
  {
    category: "Banco de Dados",
    items: ["MySQL", "ORACLE"],
  },
  {
    category: "Controle de Versão",
    items: ["SVN", "Git"],
  },
  {
    category: "Idiomas",
    items: ["Português", "Inglês"],
  },
]

export type ProjectGroup = {
  title: string
  description: string
  href?: string
  repository?: string
}

export const projects: ProjectGroup[] = [
  {
    title: "Advice",
    description: "Manutenção do site, backend e frontend",
    href: "https://www.advice.inf.br",
  },
  {
    title: "Black Pixel Studio",
    description: "Implementação de layout, frontend",
    href: "https://www.blackpixelstudio.com.br",
  },
  {
    title: "Cabanllos Schuh & Advogados",
    description: "Implementação de layout, frontend",
    href: "https://www.cabanellos.com.br",
  },
  {
    title: "Ceasa RS",
    description: "Criação do site, backend e frontend",
    href: "https://www.ceasars.com.br",
  },
  {
    title: "Dimóvel",
    description: "Manutenção do site, backend e frontend",
    href: "https://www.dimovel.com.br",
  },
  {
    title: "Ferramentas Taurus",
    description: "Manutenção do site, backend",
    href: "https://www.ferramentastaurus.com.br",
  },
  {
    title: "Feitas Macedo & Dalcin Advogados Associados",
    description: "Criação do site, frontend e backend",
    href: "https://www.fmda.com.br",
  },
  {
    title: "Hiroshima",
    description: "Manutenção do site, backend e frontend",
    href: "https://www.hiroshima.com.br",
  },
  {
    title: "IELB",
    description: "Criação do site, backend e frontend",
    href: "https://www.ielb.org.br",
  },
  {
    title: "Imobiliária Ducati",
    description:
      "Manutenção do site e criação de novas funcionalidades, backend e frontend",
    href: "https://www.imobiliariaducati.com.br",
  },
  {
    title: "Marma Construções",
    description: "Manutenção do site, backend e frontend",
    href: "https://www.marmaconstrucoes.com.br",
  },
  {
    title: "Muck",
    description: "Manutenção do site, backend e frontend",
    href: "https://www.muck.com.br",
  },
  {
    title: "Nexgroup",
    description:
      "Manutenção do site e criação de novas funcionalidades, backend e frontend",
    href: "https://www.nexgroup.com.br",
  },
  {
    title: "Sebrae RS",
    description:
      "Manutenção do site e criação de funcionalidades, backend e frontend",
    href: "https://www.sebrae-rs.com.br",
  },
  {
    title: "Spadari TI",
    description: "Criação do site, backend e frontend",
    href: "https://www.spadariti.com.br",
  },
  {
    title: "Vera Zaffari Arquitetura",
    description: "Manutenção do site, backend",
    href: "https://www.verazaffari.com.br",
  },
  {
    title: "Vilson Covatti",
    description: "Criação do site, backend e frontend",
    href: "https://www.vilsoncovatti.com.br",
  },
]

export type ExpertiseGroup = {
  title: string
  period: string
  role: string
  description: string
}

export const expertises: ExpertiseGroup[] = [
  {
    title: "Freelancer",
    period: "2014 - Atual",
    role: "Desenvolvedor Full Stack",
    description: "Desenvolvimento de sites e sistemas web",
  },
  {
    title: "N49",
    period: "2015, 2017, 2023",
    role: "Desenvolvedor Full Stack",
    description:
      "Desenvolvimento de módulos para e-commerce em múltiplos contratos de curta duração.",
  },
  {
    title: "Medialine",
    period: "2018, 2023",
    role: "Desenvolvedor Full Stack",
    description:
      "Manutenção de sites corporativos e sistemas internos em múltiplos contratos de curta duração.",
  },
  {
    title: "Quarto Distrito",
    period: "2018 - 2021",
    role: "Desenvolvedor Full Stack",
    description:
      "Desenvolvimento e manutenção de portais, landing pages, e-commerce e sistemas",
  },
  {
    title: "Multti",
    period: "2019 - 2020",
    role: "Desenvolvedor Full Stack",
    description:
      "Desenvolvimento e manutenção de sistemas voltados para a área contábil.",
  },
  {
    title: "Agencias Anteriores",
    period: "2003 - 2017",
    role: "Desenvolvedor Full Stack",
    description:
      "Chilimok, Fator Digital, Safari, Imaginis Agencia Web - Desenvolvimento e manutenção de sites, sistemas e portais ao longo de 9 anos.",
  },
]
