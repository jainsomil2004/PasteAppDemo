// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { removeFromPastes } from "../redux/pasteSlice";

// const Paste = () => {
//   const pastes = useSelector((state) => state.paste.pastes);
//   //console.log(pastes);

//   const [searchTerm, setSearchTerm] = useState("");
//   const dispatch = useDispatch();
//   const filteredData = pastes.filter((item) =>
//     item.title.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   function handleDelete(pasteId){
//     dispatch(removeFromPastes(pasteId));
//   }
//   return (
//     <div>
//       <input
//         className="p-2 rounded-2xl min-w-[600px] mt-4 "
//         type="text"
//         placeholder="search here"
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//       />

//       <div className="flex flex-col gap-5 mt-5">
//         {filteredData.length > 0 &&
//           filteredData.map((paste) => {
//             return (
//               <div className="border">
//                 <div>{paste.title}</div>
//                 <div>{paste.content}</div>
//                 <div className="flex flex-row gap-4 place-content-evenly">
//                   <button>Edit</button>
//                   <button>View</button>
//                   <button onClick={() => handleDelete(paste?._id)}>Delete</button>
//                   <button>Copy</button>
//                   <button>Share</button>
//                 </div>
//                 <div>
//                     {paste.createdAt}
//                 </div>
//               </div>
//             );
//           })}
//       </div>
//     </div>
//   );
// };

// export default Paste;


import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);

  const [searchTerm, setSearchTerm] = useState("");
   const [copiedId, setCopiedId] = useState(null); 
  const dispatch = useDispatch();

  const filteredData = pastes.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
  }

  function handleCreate(content){
    

     navigator.clipboard.writeText(content)
     toast.success("Copied to Clipboard")

  }

  const handleShare = async (pasteId) => {
    const shareUrl = `${window.location.origin}/paste/${pasteId}`;
    
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(pasteId);
      toast.success("Share link copied!");
      setTimeout(() => setCopiedId(null), 20000);
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = shareUrl;
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiedId(pasteId);
      toast.success("Share link copied!");
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div>
      <input
        className="p-2 rounded-2xl min-w-[600px] mt-4"
        type="text"
        placeholder="search here"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="flex flex-col gap-5 mt-5">
        {filteredData.length > 0 &&
          filteredData.map((paste,index) => {
            return (
              <div className="border" key={index}>  {/* ← FIXED */}
                <div>{paste.title}</div>
                <div>{paste.content}</div>

                <div className="flex flex-row gap-4 place-content-evenly">
                  <button>
                    <a href={`/?pasteId=${paste?._id}`}>
                        Edit
                    </a>
                  </button>
                  <button>
                    <a href={`/pastes/${paste?._id}`}>
                        View
                    </a>
                   

                  </button>
                  <button onClick={() => handleDelete(paste._id)}>
                    Delete
                  </button>
                  <button onClick={() => handleCreate(paste.content)}>Copy</button>
                  <button 
                    onClick={() => handleShare(paste?._id)}
                    
                  >
                    {copiedId === paste?._id ? 'Copied!' : 'Share'}
                  </button>
                </div>

                <div>
                    {new Date(paste.createdAt).toLocaleString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Paste;
