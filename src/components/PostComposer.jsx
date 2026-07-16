import React, { useState } from "react";
import {
  Image,
  Smile,
  Send,
  MapPin,
  Calendar,
} from "lucide-react";

const MAX_CHARS = 280;

export default function PostComposer() {
  const [text, setText] = useState("");

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-200 p-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <img
          src="https://i.pravatar.cc/100"
          alt="Profile"
          className="w-12 h-12 rounded-full object-cover"
        />

        <div>
          <h2 className="font-semibold text-gray-900">
            John Doe
          </h2>
          <p className="text-sm text-gray-500">
            What's happening?
          </p>
        </div>
      </div>

      {/* Text Area */}
      <textarea
        placeholder="Share your thoughts..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={MAX_CHARS}
        className="w-full mt-5 resize-none outline-none text-lg min-h-[140px] placeholder-gray-400"
      />

      {/* Image Preview Placeholder */}
      <div className="mt-3 border-2 border-dashed border-gray-300 rounded-xl h-52 flex items-center justify-center text-gray-400">
        Image Preview
      </div>

      {/* Bottom Controls */}
      <div className="mt-5 flex justify-between items-center">
        <div className="flex gap-4 text-gray-500">
          <button className="hover:text-blue-600 transition">
            <Image size={22} />
          </button>

          <button className="hover:text-yellow-500 transition">
            <Smile size={22} />
          </button>

          <button className="hover:text-red-500 transition">
            <MapPin size={22} />
          </button>

          <button className="hover:text-green-500 transition">
            <Calendar size={22} />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <span
            className={`text-sm ${
              text.length > 250
                ? "text-red-500"
                : "text-gray-500"
            }`}
          >
            {text.length}/{MAX_CHARS}
          </span>

          <button
            className={`flex items-center gap-2 px-5 py-2 rounded-xl font-medium transition ${
              text.trim()
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
            disabled={!text.trim()}
          >
            <Send size={18} />
            Post
          </button>
        </div>
      </div>
    </div>
  );
}