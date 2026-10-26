export const readClipboardImages = (event) => {
    const clipboardData = event.clipboardData || window.clipboardData;
    if (!clipboardData) return [];

    const files = [];

    if (clipboardData.items && clipboardData.items.length > 0) {
        for (let i = 0; i < clipboardData.items.length; i++) {
            const item = clipboardData.items[i];
            if (item.type.indexOf("image") !== -1 || item.kind === "file") {
                const file = item.getAsFile();
                if (file && file.type.startsWith("image/")) {
                    files.push(file);
                }
            }
        }
    }

    if (files.length === 0 && clipboardData.files && clipboardData.files.length > 0) {
        for (let i = 0; i < clipboardData.files.length; i++) {
            const file = clipboardData.files[i];
            if (file.type.startsWith("image/")) {
                files.push(file);
            }
        }
    }

    return files;
};

export const handleImagePasteOrDrop = (event, onInsertImageMarkdown) => {
    const imageFiles = readClipboardImages(event);

    if (imageFiles.length > 0) {
        event.preventDefault();
        event.stopPropagation();

        imageFiles.forEach((file) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const base64Data = e.target.result;
                const fileName = file.name || `image_${Date.now()}`;
                const imageMarkdown = `\n![${fileName}](\n${base64Data}\n)\n`;
                onInsertImageMarkdown(imageMarkdown);
            };
            reader.readAsDataURL(file);
        });

        return true;
    }

    const dropFiles = event.dataTransfer?.files;
    if (dropFiles && dropFiles.length > 0) {
        let hasImage = false;
        for (let i = 0; i < dropFiles.length; i++) {
            const file = dropFiles[i];
            if (file.type.startsWith("image/")) {
                hasImage = true;
                event.preventDefault();
                event.stopPropagation();
                const reader = new FileReader();
                reader.onload = (e) => {
                    const base64Data = e.target.result;
                    const fileName = file.name || `image_${Date.now()}`;
                    const imageMarkdown = `\n![${fileName}](\n${base64Data}\n)\n`;
                    onInsertImageMarkdown(imageMarkdown);
                };
                reader.readAsDataURL(file);
            }
        }
        if (hasImage) return true;
    }

    return false;
};
