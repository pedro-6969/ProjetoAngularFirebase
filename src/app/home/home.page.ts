import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { Livro } from './livro.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  livros: Livro[] = [
    {
      isbn: '123',
      titulo: 'Nunca desista dos seus sonhos',
      sinopse: 'Livro da psicanálise',
      paginas: '200',
      data_lancamento: '01/01/2000',
      autor: [
        { nome: 'Augusto Cury', email: 'augusto@hotmail.com' }
      ],
      categoria: [
        { nome: 'Científico' },
        { nome: 'Autoajuda' }
      ],
      editora: { nome: 'Erica', site: 'editoraerica.com' }
    },

    {
      isbn: '124',
      titulo: 'Dom Casmurro',
      sinopse: 'Romance clássico brasileiro',
      paginas: '256',
      data_lancamento: '1899',
      autor: [{ nome: 'Machado de Assis', email: 'machado@email.com' }],
      categoria: [{ nome: 'Romance' }],
      editora: { nome: 'Globo', site: 'globo.com' }
    },

    {
      isbn: '125',
      titulo: 'O Pequeno Príncipe',
      sinopse: 'Uma história poética sobre amizade',
      paginas: '96',
      data_lancamento: '1943',
      autor: [{ nome: 'Antoine de Saint-Exupéry', email: 'antoine@email.com' }],
      categoria: [{ nome: 'Fábula' }],
      editora: { nome: 'Agir', site: 'agir.com' }
    },

    // +18 livros abaixo

    {
      isbn: '126',
      titulo: '1984',
      sinopse: 'Distopia sobre vigilância',
      paginas: '328',
      data_lancamento: '1949',
      autor: [{ nome: 'George Orwell', email: 'orwell@email.com' }],
      categoria: [{ nome: 'Ficção' }],
      editora: { nome: 'Companhia das Letras', site: 'companhiadasletras.com' }
    },
    {
      isbn: '127',
      titulo: 'A Revolução dos Bichos',
      sinopse: 'Sátira política',
      paginas: '152',
      data_lancamento: '1945',
      autor: [{ nome: 'George Orwell', email: 'orwell@email.com' }],
      categoria: [{ nome: 'Fábula' }],
      editora: { nome: 'Companhia das Letras', site: 'companhiadasletras.com' }
    },
    {
      isbn: '128',
      titulo: 'Harry Potter e a Pedra Filosofal',
      sinopse: 'Fantasia mágica',
      paginas: '264',
      data_lancamento: '1997',
      autor: [{ nome: 'J.K. Rowling', email: 'jk@email.com' }],
      categoria: [{ nome: 'Fantasia' }],
      editora: { nome: 'Rocco', site: 'rocco.com' }
    },
    {
      isbn: '129',
      titulo: 'O Hobbit',
      sinopse: 'Aventura na Terra Média',
      paginas: '310',
      data_lancamento: '1937',
      autor: [{ nome: 'J.R.R. Tolkien', email: 'tolkien@email.com' }],
      categoria: [{ nome: 'Fantasia' }],
      editora: { nome: 'HarperCollins', site: 'harpercollins.com' }
    },
    {
      isbn: '130',
      titulo: 'Senhor dos Anéis',
      sinopse: 'Trilogia épica',
      paginas: '1200',
      data_lancamento: '1954',
      autor: [{ nome: 'J.R.R. Tolkien', email: 'tolkien@email.com' }],
      categoria: [{ nome: 'Fantasia' }],
      editora: { nome: 'HarperCollins', site: 'harpercollins.com' }
    },
    {
      isbn: '131',
      titulo: 'O Código Da Vinci',
      sinopse: 'Mistério e conspiração',
      paginas: '454',
      data_lancamento: '2003',
      autor: [{ nome: 'Dan Brown', email: 'dan@email.com' }],
      categoria: [{ nome: 'Suspense' }],
      editora: { nome: 'Arqueiro', site: 'arqueiro.com' }
    },
    {
      isbn: '132',
      titulo: 'A Culpa é das Estrelas',
      sinopse: 'Romance juvenil',
      paginas: '288',
      data_lancamento: '2012',
      autor: [{ nome: 'John Green', email: 'john@email.com' }],
      categoria: [{ nome: 'Romance' }],
      editora: { nome: 'Intrínseca', site: 'intrinseca.com' }
    },
    {
      isbn: '133',
      titulo: 'It: A Coisa',
      sinopse: 'Terror psicológico',
      paginas: '1138',
      data_lancamento: '1986',
      autor: [{ nome: 'Stephen King', email: 'king@email.com' }],
      categoria: [{ nome: 'Terror' }],
      editora: { nome: 'Suma', site: 'suma.com' }
    },
    {
      isbn: '134',
      titulo: 'O Iluminado',
      sinopse: 'Hotel assombrado',
      paginas: '447',
      data_lancamento: '1977',
      autor: [{ nome: 'Stephen King', email: 'king@email.com' }],
      categoria: [{ nome: 'Terror' }],
      editora: { nome: 'Suma', site: 'suma.com' }
    },
    {
      isbn: '135',
      titulo: 'Percy Jackson',
      sinopse: 'Mitologia grega moderna',
      paginas: '377',
      data_lancamento: '2005',
      autor: [{ nome: 'Rick Riordan', email: 'rick@email.com' }],
      categoria: [{ nome: 'Fantasia' }],
      editora: { nome: 'Intrínseca', site: 'intrinseca.com' }
    },
    {
      isbn: '136',
      titulo: 'A Menina que Roubava Livros',
      sinopse: 'Drama na Segunda Guerra',
      paginas: '480',
      data_lancamento: '2005',
      autor: [{ nome: 'Markus Zusak', email: 'zusak@email.com' }],
      categoria: [{ nome: 'Drama' }],
      editora: { nome: 'Intrínseca', site: 'intrinseca.com' }
    },
    {
      isbn: '137',
      titulo: 'Jogos Vorazes',
      sinopse: 'Distopia survival',
      paginas: '374',
      data_lancamento: '2008',
      autor: [{ nome: 'Suzanne Collins', email: 'suzanne@email.com' }],
      categoria: [{ nome: 'Ficção' }],
      editora: { nome: 'Rocco', site: 'rocco.com' }
    },
    {
      isbn: '138',
      titulo: 'Crepúsculo',
      sinopse: 'Romance vampírico',
      paginas: '498',
      data_lancamento: '2005',
      autor: [{ nome: 'Stephenie Meyer', email: 'meyer@email.com' }],
      categoria: [{ nome: 'Romance' }],
      editora: { nome: 'Intrínseca', site: 'intrinseca.com' }
    },
    {
      isbn: '139',
      titulo: 'Drácula',
      sinopse: 'Clássico do terror',
      paginas: '418',
      data_lancamento: '1897',
      autor: [{ nome: 'Bram Stoker', email: 'bram@email.com' }],
      categoria: [{ nome: 'Terror' }],
      editora: { nome: 'Penguin', site: 'penguin.com' }
    },
    {
      isbn: '140',
      titulo: 'Frankenstein',
      sinopse: 'Criatura artificial',
      paginas: '280',
      data_lancamento: '1818',
      autor: [{ nome: 'Mary Shelley', email: 'mary@email.com' }],
      categoria: [{ nome: 'Terror' }],
      editora: { nome: 'Penguin', site: 'penguin.com' }
    },
    {
      isbn: '141',
      titulo: 'O Alquimista',
      sinopse: 'Jornada espiritual',
      paginas: '208',
      data_lancamento: '1988',
      autor: [{ nome: 'Paulo Coelho', email: 'paulo@email.com' }],
      categoria: [{ nome: 'Filosofia' }],
      editora: { nome: 'Rocco', site: 'rocco.com' }
    },
    {
      isbn: '142',
      titulo: 'Mindset',
      sinopse: 'Mentalidade de sucesso',
      paginas: '320',
      data_lancamento: '2006',
      autor: [{ nome: 'Carol Dweck', email: 'carol@email.com' }],
      categoria: [{ nome: 'Autoajuda' }],
      editora: { nome: 'Objetiva', site: 'objetiva.com' }
    },
    {
      isbn: '143',
      titulo: 'Hábitos Atômicos',
      sinopse: 'Mudança de hábitos',
      paginas: '320',
      data_lancamento: '2018',
      autor: [{ nome: 'James Clear', email: 'james@email.com' }],
      categoria: [{ nome: 'Autoajuda' }],
      editora: { nome: 'Alta Books', site: 'altabooks.com' }
    }
  ];

}
