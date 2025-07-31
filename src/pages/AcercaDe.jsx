import './../Estilos/AcercaDe.css';
import acercade from './../imagenes/acercade/acercade.avif';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';

function AcercaDe() {
  return (
    <section className='contenedor-acerca'>
      <Helmet>
        <title>Acerca de | Peluquería Erika</title>
        <meta name="description" content="Conocé más sobre nuestra historia, valores y equipo en Peluquería Erika." />
        <meta name="keywords" content="Peluquería, Acerca de, Historia, Equipo, Belleza" />
      </Helmet>

      <motion.article
        className='items'
        initial={{ y: 50 }}
        animate={{ y: 0 }}
        transition={{ duration: 1 }}
        style={{ backgroundColor: '#e9e9e9', opacity: 1 }}
      >
        <h1>Acerca de</h1>
        <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. 
          Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit.
        </p>
      </motion.article>

      <motion.div
        className="contenedor-foto"
        initial={{ y: 50 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
      >
        <motion.img
          src={acercade}
          alt="Equipo de Peluquería Erika trabajando"
          whileHover={{ scale: 1.01 }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
      </motion.div>
    </section>
  );
}

export default AcercaDe;
