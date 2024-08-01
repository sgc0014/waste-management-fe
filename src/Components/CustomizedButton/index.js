import React from "react";
import { Button } from "react-bootstrap";

const CustomizedButton = (props) => {
  const { className, onClick = () => {}, icon, name,style={},disabled=false } = props;
  return (
    <>
      <Button
        variant=""
        className={className ? className : "btn btn-opacity"}
        onClick={() => onClick()}
        style={style}
        disabled={disabled}
      >
       {icon && <img src={icon} alt="" />} {name}
      </Button>
    </>
  );
};

export default CustomizedButton;
