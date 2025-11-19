import { useState } from "react";
import { FaImage, FaVideo } from "react-icons/fa";
import useScreenSize from "../common/ScreeenSize";

export const ImageGallary = ({ type = "image" }) => {
    const width = useScreenSize();
    const [files, setFiles] = useState([]);

    // Responsive limit
    let limit = 10; // default desktop
    if (width <= 640) {
        limit = 6; // mobile
    }

    const defaultImages = [
        { src: "./image.png" }, { src: "./image.png" }, { src: "./image.png" },
        { src: "./image.png" }, { src: "./image.png" }, { src: "./image.png" },
        { src: "./image.png" }, { src: "./image.png" }, { src: "./image.png" },
        { src: "./image.png" },
    ];

    const handleFileChange = (e) => {
        if (e.target.files.length > 0) {
            const selectedFiles = Array.from(e.target.files).map((file) =>
                ({ src: URL.createObjectURL(file) })
            );
            setFiles((prev) => [...prev, ...selectedFiles].slice(0, limit));
        }
    };

    // Determine which files to display based on limit
    const displayFiles = files.length > 0 ? files : defaultImages.slice(0, limit);

    return (
        <div className="mt-10 p-5 shadow-2xl rounded-md bg-white">
            <label htmlFor="Image" className="font-medium text-gray-700">Add Image</label>
            <div className="flex flex-col lg:flex-row gap-6 mt-4">
                
                {/* Drop / Select Area */}
                <div className="flex-shrink-0 bg-gray-100 text-gray-400 h-60 w-full lg:w-60 border-2 border-dashed rounded-md flex flex-col justify-center items-center">
                    <span className="text-5xl mb-2">
                        {type === "video" ? <FaVideo /> : <FaImage />}
                    </span>
                    <p className="text-[12px] text-center">Drop image here, paste or</p>
                    <div className="mt-4">
                        <label className="inline-flex items-center gap-2 border px-4 py-2 cursor-pointer rounded-xl hover:bg-gray-200">
                            + Select
                            <input
                                type="file"
                                className="hidden"
                                accept="image/*"
                                multiple
                                onChange={handleFileChange}
                            />
                        </label>
                    </div>
                </div>

                {/* Image Preview Grid */}
                <div className="grid gap-2 grid-cols-3 md:grid-cols-4 lg:grid-cols-5 flex-1 p-2 rounded-md">
                    {displayFiles.length > 0 ? (
                        displayFiles.map((file, idx) => (
                            <div key={idx} className="rounded-md overflow-hidden w-full h-28">
                                <img
                                    src={file.src}
                                    alt={`upload-${idx}`}
                                    className="object-cover w-full h-full"
                                />
                            </div>
                        ))
                    ) : (
                        <div className="border rounded-md w-full h-40 flex justify-center items-center bg-gray-50 text-gray-400">
                            <span>Blank Card</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
