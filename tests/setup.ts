vi.mock("fs", async () => {
    const { createFsFromVolume, vol } = await import("memfs");
    const memoryFs = createFsFromVolume(vol);
    return { ...memoryFs, default: memoryFs };
});
