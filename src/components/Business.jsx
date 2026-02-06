import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiOutlineChartBar, HiOutlineLightningBolt, HiOutlineGlobeAlt, HiOutlineShieldCheck } from 'react-icons/hi'

const businessData = [
    { id: 1, title: "Market Analysis", desc: "Bozorni chuqur tahlil qilish va raqobatchilarni o'rganish xizmati.", icon: <HiOutlineChartBar className="w-8 h-8 text-blue-500" />, color: "bg-blue-50" },
    { id: 2, title: "Fast Growth", desc: "Biznesingizni qisqa muddatda yuqori bosqichga olib chiqish strategiyasi.", icon: <HiOutlineLightningBolt className="w-8 h-8 text-yellow-500" />, color: "bg-yellow-50" },
    { id: 3, title: "Global Network", desc: "Xalqaro hamkorlar bilan aloqa o'rnatish va eksport imkoniyatlari.", icon: <HiOutlineGlobeAlt className="w-8 h-8 text-green-500" />, color: "bg-green-50" },
    { id: 4, title: "Secure Future", desc: "Biznesingiz xavfsizligi va huquqiy himoyasini kafolatlaymiz.", icon: <HiOutlineShieldCheck className="w-8 h-8 text-purple-500" />, color: "bg-purple-50" }
]

// Silliq va sokin animatsiya sozlamalari
const cardVariants = {
    hidden: { 
        opacity: 0, 
        y: 30 
    },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.15, // Har bir card orasidagi interval
            duration: 0.8,    // Davomiyligi (qancha katta bo'lsa, shuncha sekin)
            ease: [0.25, 0.1, 0.25, 1], // "Ease-out" silliq egri chizig'i
        }
    })
}

export default function Business() {
    return (
        <div className="min-h-screen bg-gray-50 p-6 md:p-12 font-sans overflow-hidden">
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2 }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Business Page</h2>
                <div className="h-1 w-20 bg-blue-500 mx-auto rounded-full"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-20">
                {businessData.map((item, index) => (
                    <motion.div
                        key={item.id}
                        custom={index} // Indexni yuboramiz
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        whileHover={{ 
                            y: -10, 
                            transition: { duration: 0.3, ease: "easeInOut" } 
                        }}
                        className="bg-white p-8 rounded-[32px] shadow-sm hover:shadow-2xl transition-shadow duration-500 border border-gray-100 flex flex-col items-center text-center"
                    >
                        <div className={`${item.color} p-4 rounded-2xl mb-6`}>
                            {item.icon}
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </motion.div>
                ))}
            </div>

            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="text-center"
            >
                <Link
                    to="/"
                    className="inline-block px-10 py-4 bg-blue-500 text-white font-medium rounded-full hover:bg-blue-600 transition-colors duration-300 shadow-lg shadow-blue-100"
                >
                    Back to Homepage
                </Link>
            </motion.div>
        </div>
    )
}