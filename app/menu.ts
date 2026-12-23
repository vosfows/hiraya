export const categories=['Pampagana|Starters','Mga Pangunahing Putahe|Mains','Kanin|Rice','Almusal|Breakfast','Meryenda|Afternoon delights','Panghimagas|Desserts','Inumin|Beverages']
let index=0
export const menu=`Lumpiang Sariwa|280|Fresh vegetable rolls with peanut sauce and crushed garlic
Ukoy na Hipon|320|Crisp shrimp fritters with squash and spiced vinegar
Kinilaw na Tanigue|390|Spanish mackerel cured in calamansi with ginger and chili
Ensaladang Talong|260|Smoky grilled eggplant with tomatoes and salted egg
Tokwa’t Baboy|290|Crisp tofu and pork in a sharp soy and vinegar dressing

Adobong Baboy|480|Pork belly slowly braised in cane vinegar, garlic and bay
Sinigang na Baboy|520|Pork ribs and garden greens in a bright tamarind broth
Kare-Kare|620|Tender oxtail in toasted peanut sauce with bagoong
Lechon Kawali|540|Crisp pork belly with a rich liver dipping sauce
Crispy Pata|980|Golden fried pork knuckle with a chili and soy dip
Pork Sisig|420|Sizzling chopped pork with onion, chili and calamansi
Chicken Inasal|460|Charcoal-grilled chicken brushed with annatto oil
Beef Caldereta|580|Slow-cooked beef in a tomato and sweet pepper stew
Pinikpikan-inspired Chicken|520|Charred chicken in ginger broth with smoked pork
Dinakdakan|450|Grilled pork tossed with fresh ginger, chili and onion

Ifugao Heirloom Rice|160|Steamed mountain rice with a delicate nutty finish
Garlic Fried Rice|140|Wok-tossed rice topped with golden garlic chips
Aligue Rice|220|Rice folded with rich crab fat and a squeeze of citrus
Tinapa Fried Rice|190|Smoked fish flakes, scallions and toasted garlic

Tapsilog|350|Marinated beef tapa with garlic rice and a fried egg
Longsilog|320|Garlic pork sausage with sinangag and a sunny egg
Bangsilog|360|Vinegar-marinated milkfish with garlic rice and egg
Tocilog|320|Sweet cured pork with garlic rice, egg and pickled papaya
Champorado with Tuyo|260|Dark chocolate rice porridge with salty dried fish

Turon with Langka|180|Caramelized banana and jackfruit in a crisp wrapper
Maruya|160|Warm saba banana fritters dusted with sugar
Puto Bumbong|220|Steamed purple rice with muscovado and grated coconut
Bibingka|240|Banana leaf rice cake with butter and salted egg
Biko|180|Sticky coconut rice topped with caramelized coconut curds
Suman with Mango|210|Leaf-wrapped sticky rice with ripe Philippine mango

Hiraya Halo-Halo|320|Shaved ice, sweet preserves, leche flan and ube
Buko Pandan|240|Young coconut ribbons and fragrant pandan jelly in cream
Leche Flan|220|Silky egg custard with dark amber caramel
Ube Halaya|220|Slow-stirred purple yam with milk and butter
Tablea Chocolate Cake|280|Dark cacao sponge layered with tablea ganache

Fresh Calamansi Juice|160|Pressed Philippine lime over ice with cane syrup
Fresh Buko Juice|180|Chilled coconut water with tender young coconut
Salabat|150|Fresh ginger tea sweetened with honey
Barako Coffee|180|Bold brewed coffee with a deep roasted aroma
Tsokolate de Batirol|220|Hot tablea chocolate whisked until frothy
Pandan Iced Tea|160|Cold black tea infused with fragrant pandan leaves`.split('\n\n').map(group=>group.split('\n').map(line=>{const [name,price,desc]=line.split('|');return {name,price,desc,id:index++}}))
