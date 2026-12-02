import Link from 'next/link';
import { Suspense, useState } from 'react';
import styles from '../../styles/Home.module.css';
//import greenThumbPDF from "../../public/GreenThumb.pdf";

import {
  Box,
  Grid,
  Heading,
  Text
} from "@chakra-ui/react";

import Banner from "../../components/Banner";

const maxWidth = 800;

export default function Home() {

  return (
    <div className={styles.body}>
      <Banner pageName="About Jake" />
      <main>
        <h1 className={styles.title}>
          Jake ("nubby") Lee
        </h1>
        <p className={styles.description}>
          GitHub: <a className={styles.link} href="https://github.com/nubbysaurus">nubbysaurus</a>
        </p>
        <p className={styles.description}>
          LinkedIn: <a className={styles.link} href="https://www.linkedin.com/in/jake-lee-23875162/">Jake (nubby) Lee</a>
        </p>
        <div>
          PLACEHOLDER FOR THESIS.
        </div>
        <div>
          PLACEHOLDER FOR RESUME.
        </div>
      </main>

      <footer className={styles.footer}>
        )  0 o .
      </footer>
    </div>
  );
}

