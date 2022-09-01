import React, { useState, useMemo, useEffect } from 'react';
import { Button } from 'react-bootstrap';

const CustomizedButton = (props) => {
  return (
    <>
      <Button variant="" className={props.className ? props.className : "btn btn-opacity"} onClick={props.onClick}>
        <img src={props.icon} alt="" /> {props.name}
      </Button>
    </>
  );
};

export default CustomizedButton;
