import { useState } from "react";

const HoverBlockWrapper = ({ mouseEnterCallbak, children }) => {
  const [isActive, setActive] = useState(false);

  const mouseEnterHandler = () => {
    setActive(true);
    if (mouseEnterCallbak) mouseEnterCallbak();
  };

  return (
    <div onMouseEnter={mouseEnterHandler} className={isActive ? "active" : ""}>
      {children}
    </div>
  );
};

export const Block1 = ({ mouseEnterCallbak, imgSrc, imgAlt }) => {
  return (
    <HoverBlockWrapper mouseEnterCallbak={mouseEnterCallbak}>
      <img src={imgSrc} alt={imgAlt} />
    </HoverBlockWrapper>
  );
};

export const Block2 = ({ mouseEnterCallbak, content }) => {
  return (
    <HoverBlockWrapper mouseEnterCallbak={mouseEnterCallbak}>
      <p>{content}</p>
    </HoverBlockWrapper>
  );
};

export const Block3 = ({ mouseEnterCallbak, userData }) => {
  return (
    <HoverBlockWrapper mouseEnterCallbak={mouseEnterCallbak}>
      <address>
        country: {userData.country}, street: {userData.street}
      </address>
    </HoverBlockWrapper>
  );
};
