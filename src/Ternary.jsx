import React from "react";

function Ternary() {
  const isOnline = true;
return (
<div>
    <p>{isOnline ? " Қолданушы онлайн" : " Қолданушы офлайн"}</p>
</div>
);

}


export default Ternary;