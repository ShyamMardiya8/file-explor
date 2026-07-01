import React, { useEffect, useState } from "react";

const FileExplorer = () => {
  const [treeData, setTreeData] = useState([]);
  const [showInput, setShowInput] = useState(false);
  const [inputData, setInputData] = useState("");
  const [focusedData, setFocusData] = useState(null);

  const handleClick = () => {
    // debugger;
    const existingTreeData = structuredClone(treeData);
    if (focusedData?.index + 1) {
      existingTreeData[focusedData?.index].childLength =
        focusedData.childLength;
      setTreeData(existingTreeData);
    }
    const _treeData = {
      name: inputData,
      key: focusedData?.key ?? "parent",
      childLength: 0,
    };
    const newTreeData = [...existingTreeData, _treeData];
    setTreeData(newTreeData);
    setInputData("");
  };
  // console.log("treeData", treeData);
  return (
    <>
      <button
        onClick={() => {
          setShowInput(true);
        }}
      >
        +button
      </button>
      {showInput && (
        <>
          <input
            value={inputData}
            onChange={(e) => setInputData(e.target.value)}
          />
          <button onClick={() => handleClick()}>Add</button>
        </>
      )}
      <ul>
        {treeData.map((i, index) => (
          <li
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              const length = i.childLength + 1;
              setFocusData({
                key: `${i.name}-child${length}`,
                childLength: length,
                index: index,
              });
            }}
          >
            {i.name}
          </li>
        ))}
      </ul>
    </>
  );
};

export default FileExplorer;
