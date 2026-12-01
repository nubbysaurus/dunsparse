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
  // Link formatting based on title.
  var projHref: string = "/projects/" + title;
  let projectButtonStyle: string = styles.card;
  if (title === "dunsparce") {
    projectButtonStyle = styles.carddunsparce;
  } else if (title === "loudred") {
    projectButtonStyle = styles.cardloudred;
  }

  // Custom button formatting based on project.
  
  return (
    <a
      className={projectButtonStyle}
      key={title}
      href={projHref}
    >
      <h3>{title}</h3>
      <p>{description}</p>
    </a>
  );
}

export default GridButton;
