import type React from "react";
// import { useState } from "react";

interface MyButtonprops {
    type : string,
    count : number | string,
    onClick : () => void,
}

const MyButton:React.FC<MyButtonprops> = (props) => {
  const {type, count, onClick } = props;
  return <button onClick={onClick} >{`${type} ${count}`}</button>
}

export default MyButton;