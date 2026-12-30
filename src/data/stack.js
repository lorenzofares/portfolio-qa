import jira from '../assets/icons/jira.png'
import postman from '../assets/icons/postman.png'
import selenium from '../assets/icons/selenium.png'
import casos from '../assets/icons/casos.png'
import regresion from '../assets/icons/regresion.png'
import smoke from '../assets/icons/smoke.png'
import mysql from '../assets/icons/mysql.svg'
import mongodb from '../assets/icons/mongodb.svg'
import git from '../assets/icons/git.svg'
import github from '../assets/icons/github.svg'
import trello from '../assets/icons/trello.svg'
import vscode from '../assets/icons/vscode.svg'
import vercel from '../assets/icons/vercel.svg'
import render from '../assets/icons/render.svg'
import javascript from '../assets/icons/javascript.svg'
import java from '../assets/icons/java.svg'
import react from '../assets/icons/react.svg'
import nodejs from '../assets/icons/nodejs.svg'
import express from '../assets/icons/express.svg'
import html5 from '../assets/icons/html5.svg'
import css3 from '../assets/icons/css3.svg'
import bootstrap from '../assets/icons/bootstrap.svg'

const item = (name, icon) => ({ name, icon })
const drawn = (name, color, path) => ({ name, color, path })

export const categories = [
  {
    label: 'Testing y calidad',
    items: [
      item('Jira', jira), item('Postman', postman), item('Selenium', selenium),
      item('Casos de prueba', casos), item('Regresión', regresion), item('Smoke', smoke),
    ],
  },
  {
    label: 'Herramientas y gestión',
    items: [
      item('MySQL', mysql), item('MongoDB', mongodb), item('Git', git),
      item('GitHub', github), item('Trello', trello), item('VS Code', vscode),
      drawn('Scrum', 'bg-[#c2603c]', 'M20 12a8 8 0 11-3-6M17 2v5h-5'),
      drawn('Kanban', 'bg-[#6a5acd]', 'M3 4h5v16H3zM10 4h5v11h-5zM17 4h4v8h-4z'),
      drawn('Excel', 'bg-[#1d7a46]', 'M3 4h18v16H3zM3 10h18M9 4v16'),
      drawn('Word', 'bg-[#2559b3]', 'M6 3h9l4 4v14H6zM9 12h7M9 16h7'),
      drawn('Outlook', 'bg-[#0f6fc6]', 'M3 6h18v12H3zM3 7l9 7 9-7'),
      item('Vercel', vercel), item('Render', render),
    ],
  },
  {
    label: 'Desarrollo',
    items: [
      item('JavaScript', javascript), item('Java', java), item('React', react),
      item('Node.js', nodejs), item('Express', express), item('HTML5', html5),
      item('CSS3', css3), item('Bootstrap', bootstrap),
    ],
  },
]