import './App.css'
import '@mantine/core/styles.css';

import {MantineProvider} from '@mantine/core';
import { theme } from './theme';
import { HomePage } from './pages/HomePage';
import { Navbar } from './components/Navbar';

function App() {
  return (
      <MantineProvider theme={theme}>
        <Navbar>
          <HomePage />
        </Navbar>
      </MantineProvider>
  )
}

export default App
