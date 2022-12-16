import React, { useRef } from "react";
import { Form } from "react-bootstrap"
import styles from "./CustomMultiSelect.module.css"
import closeIcon from "../../assets/images/close.svg";
import { useState } from "react";

function useOutsideAlerter(ref, setState) {
    React.useEffect(() => {
        function handleClickOutside(event) {
            if (ref.current && !ref.current.contains(event.target)) {
                setState(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        }; // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ref]);
}

const CustomMultiSelect = ({ }) => {
    const [openSelectMenu, setOpenSelectMenu] = useState(false)
    const menuRef = useRef(null)
    useOutsideAlerter(menuRef, setOpenSelectMenu)

    return (
        <div className={styles.custom_select_box}>
            <Form.Label>Assign Customer(s)</Form.Label>
            <div className={styles.selected_item_list}>
                <span>One <span className={styles.close_selected_item}><img src={closeIcon} alt="close" /></span></span>
                <span>Two <span className={styles.close_selected_item}><img src={closeIcon} alt="close" /></span></span>
            </div>
            <Form.Control
                className={styles.custom_select_input}
                type="search"
                placeholder=""
                onClick={() => setOpenSelectMenu(true)}
            />
            {
                openSelectMenu &&
                <>
                    <div className={styles.custom_select_items_box} ref={menuRef}>
                        <div className={styles.custom_select_list}>
                            <span>Option 1</span>
                            <span>Option 2</span>
                            <span>Option 3</span>
                            <span>Option 4</span>
                            <span>Option 5</span>
                            <span>Option 6</span>
                            <span>Option 7</span>
                            <span>Option 8</span>
                            <span>Option 9</span>
                            <span>Option 10</span>
                        </div>
                    </div>
                </>
            }
        </div>
    )
}

export default CustomMultiSelect