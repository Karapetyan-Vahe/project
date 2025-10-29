
import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { MdClose } from "react-icons/md";
import { HiMenuAlt2 } from "react-icons/hi";
import { motion } from "framer-motion";
import { logo, logoLight } from "../../../assets/images";
import Image from "../../designLayouts/Image";
import { navBarList } from "../../../constants";
import Flex from "../../designLayouts/Flex";

const Header = () => {
  const [showMenu, setShowMenu] = useState(true);
  const [sidenav, setSidenav] = useState(false);
  const [category, setCategory] = useState(false);
  const location = useLocation();

  // Handle window resizing for responsive menu
  useEffect(() => {
    const ResponsiveMenu = () => {
      setShowMenu(window.innerWidth >= 667);
    };

    ResponsiveMenu();
    window.addEventListener("resize", ResponsiveMenu);

    return () => {
      window.removeEventListener("resize", ResponsiveMenu);
    };
  }, []);

  return (
    <header className="w-full h-20 bg-white sticky top-0 z-50 border-b-[1px] border-b-gray-200">
      <nav className="h-full px-4 max-w-container mx-auto relative">
        <Flex className="flex items-center justify-between h-full">
          <Link to="/">
            {/* <Image className="w-32 object-cover" imgSrc={logo} alt="Logo" /> */}
            <h2 className="font-mono text-3xl">Logo</h2>
          </Link>

          {showMenu ? (
            <motion.ul
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2"
            >
              {navBarList.map(({ _id, title, link }) => (
                <NavLink
                  key={_id}
                  className="font-normal hover:font-bold px-4 text-base text-gray-600 hover:underline underline-offset-4 hover:text-gray-900"
                  to={link}
                  state={{ data: location.pathname.split("/")[1] }}
                >
                  <li>{title}</li>
                </NavLink>
              ))}
            </motion.ul>
          ) : (
            <HiMenuAlt2
              onClick={() => setSidenav(true)}
              className="cursor-pointer w-8 h-8"
              aria-label="Open Menu"
            />
          )}

          {sidenav && (
            <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex">
              <motion.div
                initial={{ x: -300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-3/4 max-w-xs bg-primeColor p-6 text-gray-200"
              >
                <h2 className="mb-6 text-3xl">Logo</h2>
                <ul className="flex flex-col gap-4">
                  {navBarList.map(({ _id, title, link }) => (
                    <li key={_id}>
                      <NavLink
                        to={link}
                        state={{ data: location.pathname.split("/")[1] }}
                        onClick={() => setSidenav(false)}
                        className="font-normal hover:font-bold text-lg hover:underline underline-offset-4 hover:text-white"
                      >
                        {title}
                      </NavLink>
                    </li>
                  ))}
                </ul>

                <div className="mt-4">
                  <h1
                    onClick={() => setCategory(!category)}
                    className="flex justify-between items-center text-base cursor-pointer mb-2"
                  >
                    по категориям{" "}
                    <span className="text-lg">{category ? "-" : "+"}</span>
                  </h1>
                  {category && (
                    <motion.ul
                      initial={{ y: 15, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      className="flex flex-col gap-2 text-sm"
                    >
                      <li>Бордюрный камень</li>
                      <li>Природный камень</li>
                      <li>Стеновые блоки</li>
                      <li>Тротуарная плитка</li>
                      <li>Тактильная плитка</li>
                      <li>Облицовка</li>
                    </motion.ul>
                  )}
                </div>
              </motion.div>

              <button
                onClick={() => setSidenav(false)}
                className="w-10 h-10 flex items-center justify-center text-white"
                aria-label="Close Menu"
              >
                <MdClose className="w-8 h-8" />
              </button>
            </div>
          )}
        </Flex>
      </nav>
    </header>
  );
};

export default Header;
