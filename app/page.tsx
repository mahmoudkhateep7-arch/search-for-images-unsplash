"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Loader } from "lucide-react";

import { apikeyyyyyy } from './LogoC'
const getFullUrl = (wordSearch: string, page: number) => {
  return `https://api.unsplash.com/search/photos?page=${page}&query=${wordSearch}&client_id=${apikeyyyyyy}`
}
interface Results {

  alt_description
  :
  "black and white cat lying on brown bamboo chair inside room",
  alternative_slugs
  :
  {
    en: 'black-and-white-cat-lying-on-brown-bamboo-chair-inside-room-gKXKBY-C-Dk', es:
    'gato-blanco-y-negro-acostado-en-una-silla-de-bambu-marron-dentro-de-la-habitacion-gKXKBY-C-Dk', ja: '部屋の中の茶色の竹の椅子に横たわっている黒と白の猫-gKXKBY-C-Dk', fr: 'chat-noir-et-blanc-couche-sur-une-chaise-en-bambou-marron-a-linterieur-de-la-chambre-gKXKBY-C-Dk', it: 'gatto-in-bianco-e-nero-sdraiato-su-una-sedia-di-bambu-marrone-allinterno-della-stanza-gKXKBY-C-Dk',
  },
  asset_type
  :
  "photo",
  blur_hash
  :
  "LDCtq6Me0_kp3mof%MofUwkp,cRP",
  bookmarked
  :
  false,
  breadcrumbs
  :
  [],
  color
  :
  "#598c73",
  created_at
  :
  "2018-01-02T10:20:47Z",
  current_user_collections
  :
  [],
  description
  :
  "Gipsy the Cat was sitting on a bookshelf one afternoon and just stared right at me, kinda saying: “Will you take a picture already?”",
  height
  :
  3458,
  id
  :
  "gKXKBY-C-Dk",
  liked_by_user
  :
  false,
  likes
  :
  1801,
  links
  :
  { self: 'https://api.unsplash.com/photos/black-and-white-ca…ing-on-brown-bamboo-chair-inside-room-gKXKBY-C-Dk', html: 'https://unsplash.com/photos/black-and-white-cat-lying-on-brown-bamboo-chair-inside-room-gKXKBY-C-Dk', download: 'https://unsplash.com/photos/gKXKBY-C-Dk/download?i…wxfHNlYXJjaHwxfHxjYXR8ZW58MHx8fHwxNzgwNzYxMjYxfDA', download_location: 'https://api.unsplash.com/photos/gKXKBY-C-Dk/downlo…wxfHNlYXJjaHwxfHxjYXR8ZW58MHx8fHwxNzgwNzYxMjYxfDA' },
  promoted_at
  :
  null,
  slug
  :
  "black-and-white-cat-lying-on-brown-bamboo-chair-inside-room-gKXKBY-C-Dk",
  sponsorship
  :
  null,
  topic_submissions
  :
  {},
  updated_at
  :
  "2026-06-06T15:20:02Z",
  urls
  :
  {
    raw: 'https://images.unsplash.com/photo-1514888286974-6c…HxjYXR8ZW58MHx8fHwxNzgwNzYxMjYxfDA&ixlib=rb-4.1.0',
    full: 'https://images.unsplash.com/photo-1514888286974-6c…R8ZW58MHx8fHwxNzgwNzYxMjYxfDA&ixlib=rb-4.1.0&q=85',
    regular: 'https://images.unsplash.com/photo-1514888286974-6c…Hx8fHwxNzgwNzYxMjYxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    small: 'https://images.unsplash.com/photo-1514888286974-6c…MHx8fHwxNzgwNzYxMjYxfDA&ixlib=rb-4.1.0&q=80&w=400', thumb: 'https://images.unsplash.com/photo-1514888286974-6c…MHx8fHwxNzgwNzYxMjYxfDA&ixlib=rb-4.1.0&q=80&w=200',
  },
  user
  :
  { id: 'wBu1hC4QlL0', updated_at: '2026-02-24T06:21:36Z', username: 'madhatterzone', name: 'Manja Vitolic', first_name: 'Manja', },
  width
  :
  5026,
}
export default function RippleButton() {
  const [page, setPage] = useState(1)
  const [loading, setLaoding] = useState(false)
  const [wordSearch, setWordSearch] = useState('')
  const [inputValue, setInputValue] = useState('')
  const [imgsArray, setImagsArray] = useState<[] | Results[]>([])
  const getDate = async () => {
    try {
      setLaoding(true)
      const fullUrl = getFullUrl(wordSearch, page)
      await new Promise((res) => {
        setTimeout(() => {
          res(2)
        }, 3000);
      })
      const res = await fetch(fullUrl)
      if (res.ok) {
        const data: { results: Results[] } = await res.json()
        setImagsArray((prev) => { return [...prev, ...data.results] })
        console.log(data.results)
        setLaoding(false)

      } else {
        throw new Error('some went wrong')
      }
    } catch (error) {
      setLaoding(false)

    }

  }
  const handleClickMore = () => {
    if (loading) { return }

    setPage((prev) => { return prev + 1 })
  }
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (loading) { return }

    const trimmed = inputValue.trim()
    if (trimmed == wordSearch) { return }
    if (trimmed.length > 0) {
      setImagsArray([])
      setWordSearch(trimmed)
      setPage(1)
    }


  }
  useEffect(() => {
    if (page > 1) {
      console.log('hhhhhhhh')
      //get data for page n page
      getDate()
    }
  }, [page])
  useEffect(() => {
    if (wordSearch != '') {
      // get data ofr page n page
      console.log(10)
      getDate()
    }
  }, [wordSearch])

  return (

    <>
      <section className={`ppp  pt-10 min-h-screen`}>
        {/* {loading} */}
        <div className={`text-3xl font-bold text-center py-4 tracking-wide`}>Search For Images</div>
        <div className={`px-2`}>
          <form style={{ opacity: loading ? '.5' : '1' }} className={`flex max-[530px]:flex-col  bg-white text-black  max-w-160 mx-auto`} onSubmit={handleSubmit}>
            <input autoFocus value={inputValue} onChange={(e) => { if (loading) { return }; setInputValue(e.target.value) }} type="text" className={`flex-1 outline-0 border-0 px-6 placeholder:text-[18px] bg-black text-white flex items-center placeholder:relative placeholder:bottom-1 py-2 text-2xl`} placeholder={'search for dogs or cats or anything'} />
            <button type={'submit'} className={`px-8 cursor-pointer text-3xl py-2`}>Search</button>
          </form>
        </div>
        <div className={`h-20`}></div>
        <div className={`bg-dblack`}>
          <div className={`flex justify-center  flex-wrap gap-3 max-w-300 mx-auto `}>
            {imgsArray != null && <>
              {imgsArray.map((objImg) => {

                return (
                  <div className={`bg-gray-600 relative border border-white flex justify-center items-center w-60 h-80 flex-col`} key={objImg.id}>
                    <Image unoptimized alt={objImg.alt_description} src={objImg.urls.small} width={60 * 4} height={60 * 4} className={`w-60 object-cover h-60`} />
                    <h4 className={`bg-sky-400 line-clamp-3 h-20 w-full p-2 overflow-hidden `}>{objImg.description}</h4>
                  </div>
                )
              })}

            </>}
            {loading &&
              <>
                {Array.from({ length: 10 }).map((_, idx) => {
                  return (
                    <div className={`bg-gray-600 border border-white flex justify-center items-center w-60 h-80 flex-col`} key={idx}>
                      <Loader className={`size-10 animate-spin `}></Loader>
                    </div>
                  )
                })}

              </>
            }
          </div>
        </div>

        {loading == false && imgsArray.length != 0 &&
          <div className={`py-4`}>
            <div onClick={handleClickMore}
              className={`w-fit bg-white text-black mx-auto px-8 py-3 text-2xl cursor-pointer`}>Load More</div>
          </div>

        }
      </section>


    </>



  )
}
