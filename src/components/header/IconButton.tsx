type IconButtonProps = {
<<<<<<< HEAD
 kind: "link" | "button";
 label: string;
 icon: string;
=======
  kind: "link" | "button";
  label: string;
  icon: string;
>>>>>>> 43b1759641ba72fff8e86afc5492b443d571ebe2
};

const boxClass = "flex size-9.5 items-center justify-center";

function IconButton({ kind, label, icon }: IconButtonProps) {
<<<<<<< HEAD
 if (kind === "link") {
  return (
   <a href="#" aria-label={label} className={boxClass}>
    <img src={icon} alt="" className="size-6" />
   </a>
  );
 }

 return (
  <button
   type="button"
   aria-label={label}
   className={`${boxClass} cursor-pointer`}
  >
   <img src={icon} alt="" className="size-6" />
  </button>
 );
=======
  if (kind === "link") {
    return (
      <a href="#" aria-label={label} className={boxClass}>
        <img src={icon} alt="" className="size-6" />
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-label={label}
      className={`${boxClass} cursor-pointer`}
    >
      <img src={icon} alt="" className="size-6" />
    </button>
  );
>>>>>>> 43b1759641ba72fff8e86afc5492b443d571ebe2
}

export default IconButton;
