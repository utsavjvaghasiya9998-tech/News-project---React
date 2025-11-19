// Breadcrumbs.js
import React from 'react';
import { BsChevronRight } from 'react-icons/bs';
import { Link, useLocation } from 'react-router-dom';

export const Breadcrumbs = ({header}) => {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    // Read URL params
    const queryParams = new URLSearchParams(location.search);
    const tab = queryParams.get("tab");
    const title = queryParams.get("title");   // ← NEW

    return (
        <nav aria-label="breadcrumb">
            <ol className="flex justify-items-start text-[12px]">
                <li>
                    <Link to="/" className="text-gray-600 hover:underline">
                        Home
                    </Link>
                </li>

                {pathnames.map((name, index) => {
                    const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
                    const isLast = index === pathnames.length - 1;
                    const decodedName = decodeURIComponent(name);

                    return (
                        <li key={name} className="flex items-center">
                            <span className="text-gray-600">
                                <BsChevronRight className="text-sm" />
                            </span>

                            {isLast ? (
                                <span className="text-gray-600 capitalize">

                                    {/* Always show path name */}
                                    {decodedName}

                                    {/* If title exists → show it */}
                                    {header ? ` / ${decodeURIComponent(header)}` : ""}

                                    {/* Optional: also show TAB if you need it */}
                                    {tab ? ` / ${decodeURIComponent(tab)}` : ""}
                                </span>
                            ) : (
                                <Link
                                    to={routeTo}
                                    className="text-blue-600 hover:underline capitalize"
                                >
                                    {decodedName}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
};

export default Breadcrumbs;
