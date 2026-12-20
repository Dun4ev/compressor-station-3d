export const lessons={
ru:{
 brand:'Компрессорная станция',id:'КС-01',views:['Обзор','Очистка','Привод','Компрессор','АВО','Поток'],
 ui:['Урок','Далее','Назад','Проверить себя','Сначала','Пауза','Пуск','Ночь','День','▶ Пролет','Стоп','На весь экран','Скрыть поток','Показать поток','Вопрос','Верно','Попробуйте еще','Завершить','Урок пройден','Перетащите, чтобы повернуть. Прокрутите для приближения.','Учебная модель · Движение условное','Шаг','Материалы','Обычная скорость','Замедлить'],
 legend:['До сжатия','После сжатия','После охлаждения'],
 pages:[
 ['КС-01','Зачем нужна станция?','Когда газ идет по трубе, из-за трения его давление постепенно падает. Компрессор повышает давление, чтобы газ мог двигаться дальше по магистрали.','Найдите два белых сосуда слева. С них начнем путь газа.'],
 ['F-101 A / B','Что удаляют из газа?','Газ может нести капли жидкости и твердые частицы. Фильтры-сепараторы отделяют их до попадания в компрессор. Это защищает лопатки от повреждений.','В этой модели поток делится между двумя сосудами. После очистки обе ветви соединяются.'],
 ['M-101 / K-101','Что вращает вал?','Слева электродвигатель превращает электрическую энергию во вращение. Под желтым кожухом муфта соединяет его вал с валом компрессора справа.','Турбина тоже может служить приводом. Она получает энергию от расширения газа. Здесь привод электрический, а компрессор передает энергию газу.'],
 ['K-101 · 4 ступени','Как растет давление?','Газ входит у центра рабочего колеса. Лопатки разгоняют его к краю. В неподвижном канале, диффузоре, газ замедляется, а его статическое давление растет.','Следите за белыми стрелками. Возвратный канал ведет газ к центру следующего колеса. Цвет меняется от голубого к оранжевому по мере сжатия.'],
 ['АВО-01','Зачем охлаждать газ?','При сжатии газ нагревается. В аппарате воздушного охлаждения (АВО) газ течет внутри труб. Вентиляторы прогоняют воздух снаружи, и тот уносит тепло.','Посмотрите сверху на три вентилятора. Воздух и газ разделены стенками труб.'],
 ['КС-01 · Маршрут','Проследите путь газа','Голубые стрелки ведут через фильтры к компрессору. Оранжевые показывают путь нагретого газа к охладителю. Зеленые ведут обратно в магистраль.','Попробуйте назвать три действия по порядку. Где газ очищается, где растет давление и где отводится тепло?']
 ],
 quiz:[
 ['Почему фильтры стоят перед компрессором?',['Чтобы охладить двигатель','Чтобы защитить лопатки','Чтобы повысить давление'],1,'Капли и твердые частицы могут повредить вращающиеся лопатки.'],
 ['Куда движется газ в рабочем колесе?',['От центра к краю','От края к центру','Через вал'],0,'В колесе газ идет наружу. Между ступенями возвратный канал направляет его обратно к центру.'],
 ['Что проходит через вентиляторы АВО?',['Газ из магистрали','Смесь воздуха и газа','Наружный воздух'],2,'Газ остается в трубах. Воздух обтекает их и отводит тепло.']
 ],done:'Теперь вы можете проследить путь газа от входных фильтров через четыре ступени компрессора до охладителя и магистрали.'
},
en:{
 brand:'Compressor station',id:'CS-01',views:['Overview','Filters','Drive','Compressor','Cooler','Flow'],
 ui:['Lesson','Next','Back','Take the quiz','Restart','Pause','Play','Night','Day','▶ Fly-through','Stop','Full screen','Hide flow','Show flow','Question','Correct','Try again','Finish','Lesson complete','Drag to rotate. Scroll to zoom.','Teaching model · Illustrative motion','Step','References','Normal speed','Slow down'],
 legend:['Before compression','After compression','After cooling'],
 pages:[
 ['CS-01','Why do we need a station?','As gas travels through a pipeline, friction gradually reduces its pressure. A compressor raises the pressure so the gas can keep flowing down the line.','Find the two white vessels on the left. This is where we start following the gas.'],
 ['F-101 A / B','What do the filters remove?','Gas can carry liquid droplets and solid particles. The filter separators remove them before the gas reaches the compressor, protecting its blades from damage.','In this model the gas splits between two vessels. The branches rejoin after filtration.'],
 ['M-101 / K-101','What turns the shaft?','On the left, an electric motor converts electricity into rotation. The coupling under the yellow guard connects the motor shaft to the compressor shaft on the right.','A turbine can also drive a compressor by extracting energy from expanding gas. Here the drive is electric. The compressor transfers energy to the gas.'],
 ['K-101 · 4 stages','How does pressure rise?','Gas enters near the center of a spinning wheel called an impeller. Its blades accelerate the gas outward. In a stationary passage called a diffuser, gas slows down and static pressure rises.','Follow the white arrows. A return channel guides gas to the center of the next impeller. Blue shifts to orange as compression progresses.'],
 ['AC-01','Why cool the gas?','Compression heats the gas. In the air cooler, gas flows inside tubes. Fans move outdoor air across the outside of the tubes to carry heat away.','Look down at the three fans. The tube walls keep gas and air separate.'],
 ['CS-01 · Gas path','Follow the gas','Blue arrows lead through the filters to the compressor. Orange arrows take the hot gas to the cooler. Green arrows lead back to the pipeline.','Can you name the three processes in order? Where is the gas cleaned, where does pressure rise and where is heat removed?']
 ],
 quiz:[
 ['Why are filters upstream of the compressor?',['To cool the motor','To protect the blades','To raise pressure'],1,'Droplets and solid particles can damage rotating blades.'],
 ['Which way does gas move inside an impeller?',['From the center outward','From the rim inward','Through the shaft'],0,'Gas moves outward in the wheel. Between stages a return channel guides it back toward the center.'],
 ['What flows through the cooler fans?',['Pipeline gas','Air mixed with gas','Outdoor air'],2,'Gas stays inside the tubes. Air flows around them and carries away heat.']
 ],done:'You can now trace the gas from the inlet filters through four compressor stages to the cooler and back to the pipeline.'
}}
