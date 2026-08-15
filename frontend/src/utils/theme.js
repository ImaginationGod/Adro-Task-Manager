export const getInitialTheme = () => {
    const savedTheme =
        localStorage.getItem("theme");

    if (savedTheme === "dark") {
        return "dark";
    }

    if (savedTheme === "light") {
        return "light";
    }

    return window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches
        ? "dark"
        : "light";
};

export const applyTheme = (theme) => {
    const root = document.documentElement;

    if (theme === "dark") {
        root.classList.add("dark");
    } else {
        root.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
};