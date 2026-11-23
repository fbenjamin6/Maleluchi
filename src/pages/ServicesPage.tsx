import {
  ConfettiSVG,
  CorazonSVG,
  EstrellaSVG,
  MaletinSVG,
  TortaSVG,
} from '../components/Icons'
import { Header } from '../sections/Header'
import { serviciosSociales, servicios } from '../utils/servicios'
import eventosCorpFoto from '../assets/servicios/eventosEmpresarialesFoto.jpg'
import { Footer } from '../sections/Footer'

export function ServiciosPage() {
  return (
    <>
      <Header parallaxScroll={() => {}} estaEnInicio={false} />

      <main className='bg-[#DEE8FF] w-full h-full scroll-smooth'>
        <div className='flex flex-col gap-2 sm:gap-4 items-center -mb-10'>
          <h3
            data-text='NUESTROS SERVICIOS'
            className='fredoka  text-orange reborde relative mt-20 text-center'
          >
            NUESTROS SERVICIOS
          </h3>
          <p className='text-lg xl:text-xl text-center max-sm:max-w-92 max-w-[600px]'>
            Contamos con juegos y propuestas para todas las edades, ideales para
            cumpleaños, eventos corporativos, casamientos y todo tipo de
            celebraciones.
          </p>
        </div>

        <section id='eventosSociales' className='flex flex-col w-full gap-7'>
          <div className='flex max-md:gap-4 gap-2 items-center justify-center'>
            <div className=' p-2.5 rounded-xl bg-[#BEEAFF]  max-md:scale-80'>
              <ConfettiSVG />
            </div>

            <h4 className='text-[#15B3FF] text-3xl md:text-[40px] font-semibold'>
              Eventos Sociales
            </h4>
          </div>

          <div className='flex max-lg:flex-col max-lg:items-center gap-5  justify-center w-full'>
            {serviciosSociales.map(({ serv, desc, id, imgSrc }) => {
              return (
                <article
                  key={id}
                  className='flex flex-col  rounded-3xl border border-gray-200
                  bg-[#F3F3F3] px-6 py-7 shadow-sm transition duration-300
                  hover:-translate-y-1 hover:shadow-lg w-[400px]'
                >
                  {serv == 'Cumpleaños' ? (
                    <TortaSVG />
                  ) : serv == 'Reuniones Sociales' ? (
                    <CorazonSVG />
                  ) : (
                    <EstrellaSVG />
                  )}

                  <h4 className='mt-3 text-2xl max-md:text-3xl font-semibold text-black'>
                    {serv}
                  </h4>

                  <p className='text-xl max-md:text-2xl my-auto'>{desc}</p>

                  <img
                    src={imgSrc}
                    alt={serv}
                    className=' w-full  rounded-2xl object-cover object-center '
                  />
                </article>
              )
            })}
          </div>
        </section>

        <section id='eventosCorp' className='flex flex-col w-full gap-4'>
          <div className='flex max-md:gap-4 gap-2 items-center justify-center'>
            <div className='p-2.5 rounded-xl bg-[#FEEDBE] max-md:scale-80'>
              <MaletinSVG />
            </div>

            <h4 className='text-[#F5B501] text-3xl md:text-[40px] font-semibold'>
              Eventos Corporativos
            </h4>
          </div>

          <div className='flex max-lg:flex-col-reverse bg-[#F3F3F3] px-8 py-7 gap-8 rounded-3xl  '>
            <div className='flex flex-col gap-10'>
              <p className='text-2xl'>
                Los eventos corporativos son una excelente oportunidad para
                salir de la rutina.
                <br />
                Incorporar juegos y actividades recreativas permite crear un
                ambiente más distendido, fomentar la participación y generar
                momentos de diversión que ayudan a conectar a las personas más
                allá del ámbito laboral.
              </p>

              <ul className='flex flex-col gap-10 text-xl font-semibold'>
                <li className='flex gap-3 items-center'>
                  <div className=' h-6 w-6 rounded-full border-[#F5B501] border-3 bg-[#fce5a7] '></div>
                  <p>Fortalece los vínculos</p>
                </li>
                <li className='flex gap-3 items-center'>
                  <div className=' h-6 w-6 rounded-full border-[#F5B501] border-3 bg-[#fce5a7] '></div>
                  <p>Promueve la diversión</p>
                </li>
                <li className='flex gap-3 items-center'>
                  <div className=' h-6 w-6 rounded-full border-[#F5B501] border-3 bg-[#fce5a7] '></div>
                  <p>Crea experiencias</p>
                </li>
                <li className='flex gap-3 items-center'>
                  <div className=' h-6 w-6 rounded-full border-[#F5B501] border-3 bg-[#fce5a7] '></div>
                  <p>Reduce el estrés</p>
                </li>
                <li className='flex gap-3 items-center'>
                  <div className=' h-6 w-6 rounded-full border-[#F5B501] border-3 bg-[#fce5a7] '></div>
                  <p>Fomenta la competencia saludable</p>
                </li>
              </ul>
            </div>
            <img
              className='w-1/2 max-lg:w-full max-lg:aspect-[3/2] max-lg:rounded-3xl object-center object-cover rounded-br-3xl rounded-tr-3xl'
              src={eventosCorpFoto}
              alt=''
            />
          </div>
        </section>

        <section id='servicios' className='flex flex-col w-full gap-4'>
          <div className='flex gap-4 items-center justify-center'>
            <h3
              data-text='MÁS DE NUESTROS SERVICIOS'
              className='fredoka  text-orange reborde relative mt-10 text-center'
            >
              MÁS DE NUESTROS SERVICIOS
            </h3>
          </div>

          <div className='flex gap-3.5 max-md:flex-col'>
            {servicios.map(({ serv, desc, id, imgSrc }) => {
              return (
                <article
                  key={id}
                  className='flex flex-col bg-[#F3F3F3] px-6 py-7 gap-4 rounded-3xl'
                >
                  <img src={imgSrc} alt='' className=' rounded-2xl' />
                  <h5 className='mb-3 text-2xl max-md:text-3xl font-semibold '>
                    {serv}
                  </h5>
                  <p className='text-xl max-md:text-2xl '>{desc}</p>
                </article>
              )
            })}
          </div>
        </section>
        <div className='w-full bg-[#636de0] pt-10'>
          <Footer parallaxScroll={() => {}} estaEnInicio={false} />
        </div>
      </main>
    </>
  )
}
