import image1 from './images/tour-1.jpeg'
import image2 from './images/tour-2.jpeg'
import image3 from './images/tour-3.jpeg'
import image4 from './images/tour-4.jpeg'

export const pageLinks = [
  { id: 1, href: 'Home', text: 'Home' },
  { id: 2, href: 'AboutUs', text: 'About' },
  { id: 3, href: 'Services', text: 'Services' },
  { id: 4, href: 'Tours', text: 'Tours' },
]
export const servicesOffered = [
  {
    id: 1,
    icon: 'fas fa-wallet fa-fw',
    title: 'Saving Money',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.Asperiores, officia',
  },
  {
    id: 2,
    icon: 'fas fa-tree fa-fw',
    title: 'Endless Hiking',
    text: 'Endless Hiking Experience form our experts',
  },
  {
    id: 3,
    icon: 'fas fa-socks fa-fw',
    title: 'amazing comfort',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.Asperiores, officia',
  },
]

export const ToursData = [
  {
    id: 1,
    image: image1,
    date: 'august 26th, 2020',
    title: 'Tibet Adventure',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis',
    country: 'china',
    days: '6 Days',
    cost: 'from $2100',
  },
  {
    id: 2,
    image: image2,
    date: 'October 11th, 2020',
    title: 'Best of Java',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis',
    country: 'Indonesia',
    days: '11 Days',
    cost: 'from $1400',
  },
  {
    id: 3,
    image: image3,
    date: 'September 15th, 2020',
    title: 'Explore Hong Kong',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis',
    country: 'Hong Kong',
    days: '8 Days',
    cost: 'from $5000',
  },
  {
    id: 4,
    image: image4,
    date: 'December 5th, 2019',
    title: 'Kenya Highlights',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis',
    country: 'Kenya',
    days: '20 Days',
    cost: 'from $3300',
  },
]
