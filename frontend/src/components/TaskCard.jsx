import React from "react";

const sepoliaBase = "https://sepolia.etherscan.io/tx/";
const fallback = "/defaultimg.png";

const TaskCard = ({ task }) => {
  const img = task?.image_url || fallback;
  return (
    <div className="bg-[#111827] text-white rounded-lg p-4 shadow">
      <img src={img} alt="task" className="w-full h-40 object-cover rounded mb-4" />
      <h3 className="font-semibold text-lg">{task.title}</h3>
      <p className="text-sm text-gray-300">{task.description}</p>
      <div className="mt-3 text-sm space-y-1">
        <div><b>Reward:</b> {task.reward} ETH</div>
        <div><b>Location:</b> {task.location}</div>
        {task.deadline && <div><b>Deadline:</b> {task.deadline}</div>}
        <div><b>Status:</b> {task.status}</div>
        {task.tx_hash && (
          <a
            href={`${sepoliaBase}${task.tx_hash}`}
            target="_blank" rel="noreferrer"
            className="text-blue-400 underline text-xs"
          >
            View tx
          </a>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
