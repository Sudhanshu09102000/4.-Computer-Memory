const questions = {

// Questions part
1: {
text: "What are the main categories of computer memory?",
options: ["Primary Memory and Secondary Memory", "RAM and ROM", "DRAM and SRAM", "Cache and Main Memory"],
correct: "1",
image: ''
},
2: {
text: "Which memory does a computer processor access first or directly?",
options: ["Primary Memory", "Secondary Memory", "Cache Memory", "Disk Storage"],
correct: "1",
image: ''
},
3: {
text: "Which type of memory is known as volatile memory?",
options: ["RAM", "ROM", "Cache Memory", "Secondary Memory"],
correct: "1",
image: ''
},
4: {
text: "What happens to data in RAM when the computer is shut down?",
options: ["Data is lost", "Data remains", "Data is transferred to ROM", "Data is converted to cache"],
correct: "1",
image: ''
},
5: {
text: "Which statement about DRAM is correct?",
options: ["It must be constantly refreshed", "It does not lose contents", "It needs less power than SRAM", "It is slower than SDRAM"],
correct: "1",
image: ''
},
6: {
text: "Which type of RAM does not need to be refreshed like DRAM?",
options: ["SRAM", "DRAM", "ROM", "SDRAM"],
correct: "1",
image: ''
},
7: {
text: "Which RAM type offers faster clock speeds?",
options: ["SDRAM", "SRAM", "DRAM", "ROM"],
correct: "1",
image: ''
},


// Questions part
8: {
text: "What type of memory is Read Only Memory (ROM)?",
options: ["Non-volatile", "Volatile", "Secondary", "Magnetic"],
correct: "1",
image: ''
},
9: {
text: "Which statement is correct about ROM?",
options: ["It permanently stores important data and instructions", "It loses data when power is off", "It is used for cache memory", "It requires constant refreshing"],
correct: "1",
image: ''
},
10: {
text: "Which ROM model cannot offer the erase feature for data?",
options: ["PROM", "EPROM", "EEPROM", "DRAM"],
correct: "1",
image: ''
},
11: {
text: "Which ROM type uses ultraviolet light to delete its data?",
options: ["EPROM", "PROM", "EEPROM", "SRAM"],
correct: "1",
image: ''
},
12: {
text: "Which type of ROM uses electrical beam for erasing data?",
options: ["EEPROM", "EPROM", "PROM", "SDRAM"],
correct: "1",
image: ''
},

// Questions part
13: {
text: "Which memory is the smallest and fastest in a computer?",
options: ["Register memory", "Cache memory", "RAM", "ROM"],
correct: "1",
image: ''
},
14: {
text: "What is the main function of register memory?",
options: ["Holds temporarily frequently used data", "Acts as non-volatile storage", "Stores programs permanently", "Holds virtual memory instructions"],
correct: "1",
image: ''
},
15: {
text: "What does cache memory mainly store?",
options: ["Data and programs frequently used by the CPU", "All secondary storage", "Virtual memory data", "Operating system only"],
correct: "1",
image: ''
},
16: {
text: "Which memory type is described as 'semi-volatile'?",
options: ["A type with some limited non-volatile duration", "All data is erased immediately", "Purely volatile", "Purely non-volatile"],
correct: "1",
image: ''
},
17: {
text: "Which memory allows data swapping between physical memory and operating system?",
options: ["Virtual memory", "Register memory", "SRAM", "Cache memory"],
correct: "1",
image: ''
},
18: {
text: "What is the purpose of protected memory?",
options: ["Allocates memory to each program for use", "Used for temporary storage", "Stores only the operating system", "Functions like cache memory"],
correct: "1",
image: ''
},
// Questions part
19: {
text: "What is the primary definition of secondary memory in a computer system?",
options: ["Devices built into the CPU", "Devices that are directly accessible by the CPU without a transfer step", "The storage devices in the computer or connected to the computer", "Temporary storage that is cleared when the computer is turned off"],
correct: "3",
image: ''
},
20: {
text: "Secondary memory is classified as what kind of storage in terms of data retention when the computer is turned off?",
options: ["Volatile, so it permanently stores the data", "Non-volatile, so it permanently stores the data", "Volatile, so it temporarily stores the data", "Read-only, so it cannot be updated"],
correct: "2",
image: ''
},
21: {
text: "How does the CPU typically access data stored in secondary memory?",
options: ["It can access the secondary memory directly.", "It transfers the data to the hard disk first.", "It transfers the data to primary memory first.", "It must transfer the data to the optical disk first."],
correct: "3",
image: ''
},
22: {
text: "Which two are listed as common secondary storage devices?",
options: ["RAM and ROM", "Hard disk and optical disks", "Cache memory and main memory", "CPU registers and solid state drives"],
correct: "2",
image: ''
},
23: {
text: "How does the storage capacity of a hard disk compare to that of main memory?",
options: ["It is much smaller.", "It is about the same size.", "It has enormous storage capacity compared to main memory.", "It is only used for temporary storage."],
correct: "3",
image: ''
},
24: {
text: "How many main types of secondary storage are there in a computer system?",
options: ["One", "Two", "Three", "Four"],
correct: "3",
image: ''
},
25: {
text: "USB memory sticks are an example of which type of secondary storage device?",
options: ["Optical storage devices", "Magnetic storage devices", "Primary storage devices", "Solid state storage devices"],
correct: "4",
image: ''
},
26: {
text: "Solid state storage is faster than traditional hard disk drives because data is stored electrically in what material?",
options: ["Metal spinning disk", "Plastic surface", "Silicon chips called cells", "Fiber optic cables"],
correct: "3",
image: ''
},
27: {
text: "In the cells of solid state storage devices, how is binary data stored?",
options: ["By a magnetised section representing a '1'.", "By lands and pits on the surface.", "By holding an electrical current in a transistor with an on / off mode.", "By a laser scanning the surface."],
correct: "3",
image: ''
},
28: {
text: "CDs, DVDs, and Blue-ray discs are examples of which type of secondary storage?",
options: ["Solid state storage devices", "Magnetic storage devices", "Optical storage devices", "Flash memory devices"],
correct: "3",
image: ''
},
29: {
text: "What mechanism do optical devices use to access data on the surface of a spinning disc?",
options: ["Magnetic fields to magnetise sections", "An electrical current in a transistor", "A laser to scan the surface", "Holding static charges in memory cells"],
correct: "3",
image: ''
},
30: {
text: "The surface of an optical disc is divided into tracks, and each track contains what kind of features?",
options: ["Tiny individual magnetic sections", "Many flat areas and hollows", "Transistors and silicon chips", "Electrically charged bits"],
correct: "2",
image: ''
},
31: {
text: "In optical storage, what are the flat areas and the hollows on the disc surface known as?",
options: ["Pits and lands", "Tracks and sectors", "Lands and pits", "Binary '1' and binary '0'"],
correct: "3",
image: ''
},
32: {
text: "Hard disk drives (HDDs) are a primary example of which type of secondary storage?",
options: ["Solid state storage devices", "Magnetic storage devices", "Optical storage devices", "Random access memory"],
correct: "2",
image: ''
},
33: {
text: "What do magnetic storage devices use to store data on a metal spinning disk?",
options: ["A laser beam", "An electrical current", "Optical sensors", "Magnetic fields to magnetise sections"],
correct: "4",
image: ''
},
34: {
text: "In magnetic storage devices, what does each tiny individual section of the metal spinning disk represent?",
options: ["One byte", "One bit", "One track", "One land"],
correct: "2",
image: ''
},
35: {
text: "In magnetic storage, which binary value is represented by a magnetised section?",
options: ["Binary '1'", "Binary '0'", "Binary '10'", "Binary '01'"],
correct: "1",
image: ''
},
36: {
text: "What binary value is represented by a demagnetized section in a magnetic storage device?",
options: ["Binary '1'", "Binary '0'", "Binary '10'", "Binary '01'"],
correct: "2",
image: ''
},
    // Questions part
37: {
text: "What defines a Hard Drive (HDD) as a non-removable storage device?",
options: ["It uses magnetic tape for storage.", "It stores data in segments of concentric circles.", "It is an electronic data storage medium.", "It can only be read, not written to."],
correct: "2",
image: ''
},
38: {
text: "At what range of speeds can the magnetic disks or platters in a hard drive rotate?",
options: ["500 to 1,000 RPM", "5,400 to 15,000 RPM", "1,000 to 5,000 RPM", "20,000 to 50,000 RPM"],
correct: "2",
image: ''
},
39: {
text: "What is the general definition of an Optical disk?",
options: ["A non-removable storage device using magnetic fields.", "A high-speed solid-state memory.", "An electronic data storage medium that can be written to and read using a low-powered laser beam.", "A flexible magnetic disk sealed in a plastic carrier."],
correct: "3",
image: ''
},
40: {
text: "What does CD-ROM stand for, and what is its typical use and capacity?",
options: ["Compact Disc - Rewritable, used for data backup, 4.7 GB capacity.", "Compact Disc - Read Only Memory, used for distribution of commercial software, 640 MB capacity.", "Compact Disc - Write Once Read Many, used for permanent archiving, 700 MB capacity.", "Compact Disc - Random Access Memory, used as primary storage, 32 GB capacity."],
correct: "2",
image: ''
},
41: {
text: "What is the functional difference between CD-R and CD-RW optical disks?",
options: ["CD-R is Read Only; CD-RW is Read Many.", "CD-R is 'Write Once, Read Many' times; CD-RW is rewritable multiple times.", "CD-R is Rewritable; CD-RW is Read Only.", "CD-R has a larger capacity than CD-RW."],
correct: "2",
image: ''
},
42: {
text: "What is the storage capacity of a typical DVD compared to a CD, and what is the capacity value given?",
options: ["Smaller than CD, 1.44 MB capacity", "Similar to CD, 640 MB capacity", "Significantly larger than CD, 4.7 GB capacity", "Much larger than CD, 200 GB capacity"],
correct: "3",
image: ''
},
43: {
text: "What does the term WORM (Write Once Read Many) describe in relation to data storage?",
options: ["A memory that retains data in the absence of a power supply.", "A storage device sealed in which information, once written, cannot be modified.", "A magnetic tape used in recording sound.", "An electronic medium that can be written to and read using a laser."],
correct: "2",
image: ''
},
44: {
text: "A Floppy disk is composed of what materials and used for what historical purposes?",
options: ["Semiconductor chips; for primary memory.", "A thin, flexible magnetic disk sealed in a square plastic carrier; used to distribute software, transfer files, and create backup copies.", "Magnetic platters; for high-speed, high-capacity storage.", "Metal and plastic discs; for optical data storage."],
correct: "2",
image: ''
},
45: {
text: "What device is required to read and write data from a floppy disk?",
options: ["A CD-ROM drive", "A Hard Disk Drive (HDD)", "A Floppy Disk Drive (FDD)", "A USB port"],
correct: "3",
image: ''
},
46: {
text: "What is Magnetic Tape primarily used for?",
options: ["Storing data that is currently being used by the processing unit.", "Recording sound, pictures, or computer data.", "Storing volatile data for quick access.", "Providing a non-volatile memory solution with high speeds."],
correct: "2",
image: ''
},
47: {
text: "What is the defining characteristic of Flash memory?",
options: ["It is a magnetic tape used for sound.", "It is a kind of memory that retains data in the absence of a power supply.", "It is a volatile memory directly accessed by the CPU.", "It has a storage capacity usually in 16 to 32 GB."],
correct: "2",
image: ''
},
48: {
text: "How is Primary memory typically categorized in terms of volatility?",
options: ["It is always non-volatile memory.", "It is categorized as volatile & non-volatile memories.", "It is always auxiliary memory.", "It is only a backup memory."],
correct: "2",
image: ''
},
49: {
text: "What are the common names used for Primary memory?",
options: ["Backup memory or Auxiliary memory", "Secondary memory or External memory", "Internal memory or Main memory", "I/O channels memory"],
correct: "3",
image: ''
},
50: {
text: "How is data accessed by the processing unit in Primary memory?",
options: ["It is first copied from secondary memory.", "It cannot be accessed directly.", "Data is directly accessed by the processing unit.", "It is accessed via I/O channels."],
correct: "3",
image: ''
},
51: {
text: "What kind of data/information does Primary memory typically hold?",
options: ["Substantial amount of data and information up to terabytes.", "Only data that is currently being used by the processing unit.", "Data that is permanently stored even if power is switched off.", "Backup copies of data."],
correct: "2",
image: ''
},
52: {
text: "What is the typical capacity range for Primary memory?",
options: ["Usually in 16 to 32 GB", "From 200 GB to terabytes", "Usually in 640 MB", "Usually in 4.7 GB"],
correct: "1",
image: ''
},
53: {
text: "How can Primary memory be accessed in the computer system?",
options: ["It is accessed via I/O channels.", "It can be accessed by the data bus.", "It is accessed directly by the processor without any bus.", "It is accessed first by the secondary memory."],
correct: "2",
image: ''
},
54: {
text: "How does the cost of Primary memory compare to that of secondary memory?",
options: ["Primary memory is cheaper than secondary memory.", "Primary memory is costlier than secondary memory.", "Both are approximately the same cost.", "The cost comparison is not relevant."],
correct: "2",
image: ''
},
55: {
text: "How is Secondary memory described in terms of volatility?",
options: ["It is always a non-volatile memory.", "It is categorized as volatile & non-volatile memories.", "It is a type of volatile memory only.", "It is a memory whose contents are lost if the power is switched off."],
correct: "1",
image: ''
},
56: {
text: "What are Secondary memory's alternative names?",
options: ["Volatile memory or Internal memory", "Backup memory or Additional memory or Auxiliary memory", "Data bus memory or Primary memory", "Processing memory or Main memory"],
correct: "2",
image: ''
},
57: {
text: "How does the processor access data in Secondary memory?",
options: ["Data can be accessed directly by the processor.", "Data is directly accessed by the processing unit.", "Data cannot be accessed directly by the processor. It is first copied from secondary memory to primary memory. Only then CPU can access it.", "Data is accessed via the data bus."],
correct: "3",
image: ''
},
58: {
text: "What quantity of data and information does Secondary memory store?",
options: ["Only data that is currently being used by the processing unit.", "It stores a substantial amount of data and information.", "Typically holds data in the 16 to 32 GB range.", "It stores data that is lost when the power is off."],
correct: "2",
image: ''
},
59: {
text: "What is the typical capacity range for Secondary memory?",
options: ["Usually in 16 to 32 GB", "Capacity is generally from 200 GB to terabytes", "Usually in 640 MB", "The capacity is the same as Primary memory."],
correct: "2",
image: ''
},
60: {
text: "How is Secondary memory accessed in the computer system?",
options: ["Secondary memory is accessed by I/O channels.", "Secondary memory can be accessed by the data bus.", "It is accessed directly by the processor.", "It is accessed only by the operating system."],
correct: "1",
image: ''
},
61: {
text: "How does the cost of Secondary memory compare to that of primary memory?",
options: ["Secondary memory is costlier than primary memory.", "Secondary memory is cheaper than primary memory.", "Both are approximately the same cost.", "The cost comparison is not relevant."],
correct: "2",
image: ''
},
    

    
};

