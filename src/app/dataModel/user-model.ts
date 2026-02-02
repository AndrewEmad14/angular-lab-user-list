export  interface User {
  image: string;
  title: 'Admin' | 'Moderator' | 'Client';
  name: string;
  email: string;
  phone: string;
  birthdate: string;
}

export const mockData: User[] = [
  {
    image: 'https://api.dicebear.com/7.x/adventurer/svg?seed=John',
    title: 'Admin',
    name: 'John Anderson',
    email: 'john.anderson@example.com',
    phone: '+1-555-0101',
    birthdate: '1985-03-15'
  },
  {
    image: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Sarah',
    title: 'Moderator',
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@example.com',
    phone: '+1-555-0102',
    birthdate: '1990-07-22'
  },
  {
    image: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Michael',
    title: 'Client',
    name: 'Michael Chen',
    email: 'michael.chen@example.com',
    phone: '+1-555-0103',
    birthdate: '1988-11-08'
  },
  {
    image: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Emily',
    title: 'Admin',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@example.com',
    phone: '+1-555-0104',
    birthdate: '1992-05-30'
  },
  {
    image: 'https://api.dicebear.com/7.x/adventurer/svg?seed=David',
    title: 'Client',
    name: 'David Thompson',
    email: 'david.thompson@example.com',
    phone: '+1-555-0105',
    birthdate: '1987-09-12'
  },
  {
    image: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Jessica',
    title: 'Moderator',
    name: 'Jessica Lee',
    email: 'jessica.lee@example.com',
    phone: '+1-555-0106',
    birthdate: '1993-01-25'
  }
];