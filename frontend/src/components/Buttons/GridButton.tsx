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
 *  title       - Used to create an HREF.
 *  description - Appears on button.
 */
type GridButtonProps = {
  title: string;
  description: string;
};

function GridButton({
  title,
  description = ""
}: GridButtonProps) {
  var projHref: string = "/projects/" + title;
  return (
    <a
      className={styles.card}
      key={title}
      href={projHref}
    >
      <h3>{title}</h3>
      <p>{description}</p>
    </a>
  );
}

export default GridButton;
