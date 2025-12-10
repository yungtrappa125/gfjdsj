import React, { useEffect, useRef } from 'react';
import styles from "./Contact.module.css";
import socials1 from '../../assets/images/socials-1.png';
import socials2 from '../../assets/images/socials-2.png';
const Footer = () => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://api-maps.yandex.ru/2.1/?apikey=ваш_ключ_API&lang=ru_RU';
    script.async = true;
    
    script.onload = () => {
      window.ymaps.ready(() => {
        const targetCoordinates = [55.713486, 37.631757];
        
        const map = new window.ymaps.Map(mapRef.current, {
          center: targetCoordinates,
          zoom: 16,
          controls: ['zoomControl', 'fullscreenControl']
        });
        
        const placemark = new window.ymaps.Placemark(
          targetCoordinates,
          {
            hintContent: 'Dubininskaya Ulitsa, 96',
            balloonContent: `
              <div style="padding: 5px;">
                <strong>Наш адрес:</strong><br/>
                Dubininskaya Ulitsa, 96<br/>
                Moscow, Russia, 115093
              </div>
            `
          },
          {
            preset: 'islands#redDotIconWithCaption',
            iconColor: '#ff0000',
            draggable: false
          }
        );
        
        map.geoObjects.add(placemark);
        
        mapInstanceRef.current = map;
      });
    };

    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
      if (mapInstanceRef.current) {
        mapInstanceRef.current.destroy();
      }
    };
  }, []);

  return (
     <div className="contact">
      <div className={styles.contact__container}>
        <div className={styles.contact__left}>
          <div className={styles.contact__section}>
            <h3 className={styles.contact__title}>Contact</h3>
            <div className={styles.contact__card}>
              <div className={styles.contact__item}>
                <strong className={styles.contact__item_label}>Phone</strong>
                <div className={styles.contact__item_value}>+7 (499) 350-66-04</div>
              </div>
              <div className={styles.contact__item}>
                <strong className={styles.contact__item_label}>Socials</strong>
                <div className={styles.contact__socials}>
                  <span className={styles.contact__socials_icon}>
                    <img src={socials1} alt="" />
                  </span>
                  <span className={styles.contact__socials_icon}>
                    <img src={socials2} alt="" />
                  </span>
                </div>
              </div>                            
            </div>



            <div className={styles.contact__card}>
              <div className={styles.contact__item}>
                <strong className={styles.contact__item_label}>Address</strong>
                <div className={styles.contact__item_value}>
                  Dubininskaya Ulitsa, 96, Moscow, Russia, 115093
                </div>
              </div>
              
              <div className={styles.contact__item}>
                <strong className={styles.contact__item_label}>Working Hours</strong>
                <div className={styles.contact__item_value}>24 hours a day</div>
              </div>
            </div>
          </div>              
        </div>

        
        <div className={styles.contact__bottom}>
          <div className={styles.contact__map_container}>
            <div 
              ref={mapRef} 
              className={styles.contact__yandex_map} 
              style={{ width: '100%', height: '300px' }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default Footer;