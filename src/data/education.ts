import { EducationItem } from '../types/portfolio';

export const educationData: EducationItem[] = [
  {
    id: 'btech-ece',
    degree: 'B.Tech — Electronics & Communication Engineering (ECE)',
    institution: 'Dr. Ambedkar Institute of Technology',
    periodOrYear: 'Graduation Year: 2023',
    scoreLabel: 'CGPA',
    scoreValue: '7.5',
    focusAreas: [
      'Engineering Foundations & Analytical Problem Solving',
      'Data Structures, Algorithms & Object-Oriented Programming',
      'Software Engineering & Backend Systems Transition',
    ],
  },
  {
    id: 'higher-secondary',
    degree: '12th Standard (Higher Secondary)',
    institution: 'Saraswati Shiksha Mandir',
    periodOrYear: 'Higher Secondary Education',
    scoreLabel: 'Percentage',
    scoreValue: '72%',
    focusAreas: [
      'Physics, Chemistry & Mathematics (PCM)',
      'Quantitative Reasoning & Analytical Foundations',
    ],
  },
  {
    id: 'secondary',
    degree: '10th Standard (Secondary)',
    institution: 'Saraswati Shiksha Mandir',
    periodOrYear: 'Secondary Education',
    scoreLabel: 'Percentage',
    scoreValue: '81%',
    focusAreas: [
      'Core Sciences, Mathematics & Foundational Computing',
    ],
  },
];
