import {
  Box,
  Heading,
  Text
} from "@chakra-ui/react";

import styles from '../../styles/Home.module.css';

/**
 * GridButton(href, title, description)
 *
 * Button for use in grids (like those displaying projects). This button should
 * change color and gain a shadow when a user hovers over it.
 *
 * Args:
 *  href        -
 *  title       -
 *  description - 
 */
type GridButtonProps = {
  href: string;
  title: string;
  description: string;
};

function GridButton({
  href,
  title,
  description = ""
}: GridButtonProps) {
  return (
    <a
      className={styles.card}
      key={title}
      href={href}
    >
      <h3>{title}</h3>
      <p>{description}</p>
    </a>
  );
}

export default GridButton;
