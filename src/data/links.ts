// Sites e perfis listados em /links/. Para incluir um novo, acrescente um item no grupo certo.
import type { Locale } from '../i18n';

type Text = Record<Locale, string>;

export interface Link {
  href: string;
  title: string;
  description: Text;
}

export interface LinkGroup {
  title: Text;
  links: Link[];
}

export const LINK_GROUPS: LinkGroup[] = [
  {
    title: { 'pt-br': 'Sites', en: 'Sites' },
    links: [
      {
        href: 'https://rafaeldutra.me',
        title: 'rafaeldutra.me',
        description: {
          'pt-br': 'Este site: blog, projetos, palestras e currículo.',
          en: 'This site: blog, projects, talks and resume.',
        },
      },
      {
        href: 'https://docker.rafaeldutra.me',
        title: 'Documentação Docker',
        description: {
          'pt-br': 'Guia em português sobre Docker: instalação, imagens, containers e uso no dia a dia.',
          en: 'Docker guide in Portuguese: installation, images, containers and everyday use.',
        },
      },
      {
        href: 'https://linux.rafaeldutra.me',
        title: 'Comandos Linux',
        description: {
          'pt-br': 'Introdução ao Linux e referência dos comandos mais usados no terminal.',
          en: 'Introduction to Linux and a reference of the most used terminal commands (in Portuguese).',
        },
      },
    ],
  },
  {
    title: { 'pt-br': 'Perfis', en: 'Profiles' },
    links: [
      {
        href: 'https://github.com/raffaeldutra',
        title: 'GitHub',
        description: {
          'pt-br': 'Código aberto: módulos Terraform, roles Ansible, imagens Docker e dotfiles.',
          en: 'Open source: Terraform modules, Ansible roles, Docker images and dotfiles.',
        },
      },
      {
        href: 'https://gitlab.com/raffaeldutra',
        title: 'GitLab',
        description: {
          'pt-br': 'Repositórios e pipelines de CI/CD.',
          en: 'Repositories and CI/CD pipelines.',
        },
      },
      {
        href: 'https://hub.docker.com/u/raffaeldutra',
        title: 'Docker Hub',
        description: {
          'pt-br': 'Imagens Docker publicadas.',
          en: 'Published Docker images.',
        },
      },
      {
        href: 'https://registry.terraform.io/namespaces/raffaeldutra',
        title: 'Terraform Registry',
        description: {
          'pt-br': 'Módulos Terraform publicados.',
          en: 'Published Terraform modules.',
        },
      },
      {
        href: 'https://www.linkedin.com/in/rafaeldutra',
        title: 'LinkedIn',
        description: {
          'pt-br': 'Experiência profissional e contato.',
          en: 'Professional experience and contact.',
        },
      },
      {
        href: 'https://twitter.com/raffaeldutra',
        title: 'X (Twitter)',
        description: {
          'pt-br': 'Comentários rápidos sobre tecnologia.',
          en: 'Quick takes on technology.',
        },
      },
      {
        href: 'https://www.youtube.com/playlist?list=PLZJThJjvPpHlgV4AjZDstipTZhEuV_OIz',
        title: 'YouTube',
        description: {
          'pt-br': 'Vídeos e gravações de palestras.',
          en: 'Videos and talk recordings.',
        },
      },
      {
        href: 'https://speakerdeck.com/raffaeldutra',
        title: 'Speaker Deck',
        description: {
          'pt-br': 'Slides das palestras mais recentes.',
          en: 'Slides from recent talks.',
        },
      },
      {
        href: 'https://www.slideshare.net/raffaeldutra',
        title: 'SlideShare',
        description: {
          'pt-br': 'Slides de palestras mais antigas.',
          en: 'Slides from older talks.',
        },
      },
      {
        href: 'mailto:raffaeldutra@gmail.com?subject=Contato%20via%20site',
        title: 'E-mail',
        description: {
          'pt-br': 'Para falar diretamente comigo.',
          en: 'To reach me directly.',
        },
      },
    ],
  },
];
