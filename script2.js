const explanations = {
 // Explanations part
1: {
text: "Computer memory is categorized into two types: Primary Memory and Secondary Memory.",
image: ""
},
2: {
text: "Primary memory is the computer memory that a processor or computer accesses first or directly. It is used for running applications and services stored temporarily.",
image: ""
},
3: {
text: "RAM is a volatile memory. It means it does not store data or instructions permanently.",
image: ""
},
4: {
text: "As soon as you shut down the computer, the RAM loses all the data.",
image: ""
},
5: {
text: "DRAM: Dynamic memory must be constantly refreshed, or it loses its contents.",
image: ""
},
6: {
text: "SRAM: SRAM is faster and less volatile than DRAM but requires more power and is more expensive. It does not need to be refreshed like DRAM.",
image: ""
},
7: {
text: "SDRAM (Synchronous Dynamic Random-Access Memory) is a type of DRAM that can run at much higher clock speeds.",
image: ""
},
 
// Explanations part
8: {
text: "ROM is a non-volatile memory. It does not lose its data or programs that are written on it at the time of manufacture.",
image: ""
},
9: {
text: "ROM is a permanent memory that contains all important data and instructions needed to perform important tasks like the boot process.",
image: ""
},
10: {
text: "PROM (Programmable Read Only Memory) maintains large storage media but cannot offer the erase features in ROM. PROM chips allow data to be written once and read many times, but data cannot be erased by other programs.",
image: ""
},
11: {
text: "EPROM (Erasable Programmable Read Only Memory) can have its data deleted by passing ultraviolet light over the chip, which erases the chip so that it can be reprogrammed.",
image: ""
},
12: {
text: "EEPROM (Electrically Erasable Programmable Read Only Memory) is similar to EPROM but it uses electrical beam to erase the data.",
image: ""
},
 // Explanations part
13: {
text: "Register memory is the smallest and fastest memory in a computer. It is located in the CPU in the form of registers.",
image: ""
},
14: {
text: "Register temporarily holds frequently used data, instructions, and memory addresses that can be quickly accessed by the CPU.",
image: ""
},
15: {
text: "Cache memory holds the data and programs frequently used by the CPU, and is smaller but faster than main memory.",
image: ""
},
16: {
text: "Semi-volatile memory is a memory type with some limited non-volatile duration after power is removed.",
image: ""
},
17: {
text: "Virtual memory is a system where physical memory is controlled by the operating system, allowing swapping of data with physical storage.",
image: ""
},
18: {
text: "Protected memory ensures each program is given an area of memory to use, increasing reliability and security.",
image: ""
},
// Explanations part
19: {
text: "The storage devices in the computer or connected to the computer are known as secondary memory of the computer.",
image: ""
},
20: {
text: "It is non-volatile in nature so permanently stores the data even when the computer is turned off.",
image: ""
},
21: {
text: "The CPU can't directly access the secondary memory. First the secondary memory data is transferred to primary memory then CPU can access it.",
image: ""
},
22: {
text: "Common secondary storage devices are the hard disk and optical disks.",
image: ""
},
23: {
text: "The hard disk has enormous storage capacity compared to main memory.",
image: ""
},
24: {
text: "There are three main types of secondary storage in a computer system:",
image: ""
},
25: {
text: "Solid state storage devices (such as USB memory sticks):",
image: ""
},
26: {
text: "Solid state storage is also faster than traditional hard disk drives because the data is stored electrically in silicon chips called cells.",
image: ""
},
27: {
text: "Within the cells, the binary data is stored by holding an electrical current in a transistor with an on / off mode.",
image: ""
},
28: {
text: "Optical storage devices (such as CD, DVD and Blue-ray discs):",
image: ""
},
29: {
text: "Optical devices use a laser to scan the surface of a spinning disc made from metal and plastic.",
image: ""
},
30: {
text: "The disc surface is divided into tracks, with each track containing many flat areas and hollows.",
image: ""
},
31: {
text: "The flat areas are known as lands and the hollows are as pits.",
image: ""
},
32: {
text: "Magnetic storage devices (such as hard disk drives):",
image: ""
},
33: {
text: "Magnetic devices such as hard disk drives use magnetic fields to magnetise tiny individual sections of a metal spinning disk.",
image: ""
},
34: {
text: "Each tiny section represents one bit.",
image: ""
},
35: {
text: "A magnetised section represents a binary '1' and a demagnetized section represents a binary '0'.",
image: ""
},
36: {
text: "A magnetised section represents a binary '1' and a demagnetized section represents a binary '0'.",
image: ""
},
 // Explanations part
37: {
text: "Hard Drive: It is a non-removable storage device containing magnetic disks or platters rotating at high speeds. The hard drives store data in segments of concentric circles.",
image: ""
},
38: {
text: "It may spin at 5,400 to 15,000 RPM.",
image: ""
},
39: {
text: "Optical disk: an electronic data storage medium that can be written to and read using a low-powered laser beam.",
image: ""
},
40: {
text: "CD-ROM: \"Read Only\" (used for distribution of commercial software, for example) Standard storage capacity is 640MB.",
image: ""
},
41: {
text: "CD-R (or CD-WORM): \"Write Once, Read Many\" times. CD-RW: rewritable multiple times.",
image: ""
},
42: {
text: "DVD: similar to CD, but with significantly larger storage capacity (4.7GB).",
image: ""
},
43: {
text: "Write once read many (WORM) describes a data storage device in which information, once written, cannot be modified.",
image: ""
},
44: {
text: "Floppy Disk: Floppy disk is composed of a thin, flexible magnetic disk sealed in a square plastic carrier. Floppy disks were widely used to distribute software, transfer files, and create backup copies of data.",
image: ""
},
45: {
text: "To read and write data from a floppy disk, a computer system must have a floppy disk drive (FDD).",
image: ""
},
46: {
text: "Magnetic Tape: Magnetic tape used in recording sound, pictures, or computer data.",
image: ""
},
47: {
text: "Flash memory: a kind of memory that retains data in the absence of a power supply.",
image: ""
},
48: {
text: "The primary memory is categorized as volatile & nonvolatile memories.",
image: ""
},
49: {
text: "These memories are also called internal memory.",
image: ""
},
50: {
text: "Data is directly accessed by the processing unit.",
image: ""
},
51: {
text: "It holds data or information that is currently being used by the processing unit.",
image: ""
},
52: {
text: "Capacity is usually in 16 to 32 GB.",
image: ""
},
53: {
text: "Primary memory can be accessed by the data bus.",
image: ""
},
54: {
text: "Primary memory is costlier than secondary memory.",
image: ""
},
55: {
text: "The secondary memory is always a non-volatile memory.",
image: ""
},
56: {
text: "Secondary memory is known as a Backup memory or Additional memory or Auxiliary memory.",
image: ""
},
57: {
text: "Data cannot be accessed directly by the processor. It is first copied from secondary memory to primary memory. Only then CPU can access it.",
image: ""
},
58: {
text: "It stores a substantial amount of data and information.",
image: ""
},
59: {
text: "Capacity is generally from 200 GB to terabytes.",
image: ""
},
60: {
text: "Secondary memory is accessed by I/O channels.",
image: ""
},
61: {
text: "Secondary memory is cheaper than primary memory.",
image: ""
},
 



    
};