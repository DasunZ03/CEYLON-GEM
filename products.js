const SITE_CONFIG = {
  brand: "Ceylon Gems",
  currency: "LKR",
  whatsapp: {
    number: "94770000000",
    display: "+94 77 000 0000"
  }
};

const gems = [
 {id:1,name:"Royal Blue Ceylon Sapphire",category:"Blue Sapphire",price:285000,carat:2.35,color:"Royal Blue",clarity:"Eye Clean",cut:"Oval Mixed",treatment:"Unheated",origin:"Sri Lanka",certificate:"GIC-CG-0001",stock:1,image:"images/gems/blue-sapphire.svg",featured:true,description:"A rich blue Ceylon sapphire presented as a premium sample listing."},
 {id:2,name:"Ceylon Padparadscha Sapphire",category:"Padparadscha",price:650000,carat:1.82,color:"Pinkish Orange",clarity:"Very Good",cut:"Oval",treatment:"Unheated",origin:"Sri Lanka",certificate:"GIC-CG-0002",stock:1,image:"images/gems/padparadscha.svg",featured:true,description:"A warm pink-orange sapphire inspired by the celebrated Padparadscha colour range."},
 {id:3,name:"Ceylon Star Sapphire",category:"Star Sapphire",price:175000,carat:5.40,color:"Blue Grey",clarity:"Translucent",cut:"Cabochon",treatment:"Not Specified",origin:"Sri Lanka",certificate:"GIC-CG-0003",stock:1,image:"images/gems/star-sapphire.svg",featured:true,description:"A cabochon-style star sapphire sample with a visible optical character."},
 {id:4,name:"Ceylon Chrysoberyl Cat's Eye",category:"Cat's Eye",price:420000,carat:3.15,color:"Honey Green",clarity:"Translucent",cut:"Cabochon",treatment:"Not Specified",origin:"Sri Lanka",certificate:"GIC-CG-0004",stock:1,image:"images/gems/cats-eye.svg",featured:true,description:"A honey-toned chrysoberyl cat's eye sample with a classic cabochon presentation."},
 {id:5,name:"Ceylon Ruby",category:"Ruby",price:195000,carat:1.65,color:"Pinkish Red",clarity:"Very Good",cut:"Oval",treatment:"Not Specified",origin:"Sri Lanka",certificate:"GIC-CG-0005",stock:1,image:"images/gems/ruby.svg",featured:true,description:"A Sri Lankan ruby sample with a vibrant pinkish-red appearance."},
 {id:6,name:"Ceylon Alexandrite",category:"Alexandrite",price:890000,carat:1.20,color:"Green / Reddish Change",clarity:"Very Good",cut:"Oval",treatment:"Not Specified",origin:"Sri Lanka",certificate:"GIC-CG-0006",stock:1,image:"images/gems/alexandrite.svg",featured:true,description:"A colour-change gemstone sample inspired by the rare alexandrite variety."},
 {id:7,name:"Ceylon Blue Spinel",category:"Spinel",price:125000,carat:2.10,color:"Electric Blue",clarity:"Eye Clean",cut:"Cushion",treatment:"Unheated",origin:"Sri Lanka",certificate:"GIC-CG-0007",stock:1,image:"images/gems/spinel.svg",featured:false,description:"A bright blue spinel sample with a clean modern cushion cut."},
 {id:8,name:"Ceylon Hessonite Garnet",category:"Garnet",price:78000,carat:4.60,color:"Cinnamon Orange",clarity:"Translucent",cut:"Oval",treatment:"Not Specified",origin:"Sri Lanka",certificate:"GIC-CG-0008",stock:1,image:"images/gems/garnet.svg",featured:false,description:"A cinnamon-orange hessonite garnet sample."},
 {id:9,name:"Ceylon Yellow Sapphire",category:"Yellow Sapphire",price:240000,carat:2.75,color:"Golden Yellow",clarity:"Eye Clean",cut:"Oval",treatment:"Not Specified",origin:"Sri Lanka",certificate:"GIC-CG-0009",stock:1,image:"images/gems/yellow-sapphire.svg",featured:false,description:"A golden yellow sapphire sample for a classic Ceylon collection."},
 {id:10,name:"Ceylon Green Tourmaline",category:"Tourmaline",price:92000,carat:3.25,color:"Forest Green",clarity:"Very Good",cut:"Emerald",treatment:"Not Specified",origin:"Sri Lanka",certificate:"GIC-CG-0010",stock:1,image:"images/gems/tourmaline.svg",featured:false,description:"A green tourmaline sample with a clean emerald-style cut."},
 {id:11,name:"Ceylon Blue Zircon",category:"Zircon",price:68000,carat:4.10,color:"Sky Blue",clarity:"Eye Clean",cut:"Oval",treatment:"Not Specified",origin:"Sri Lanka",certificate:"GIC-CG-0011",stock:1,image:"images/gems/zircon.svg",featured:false,description:"A lively blue zircon sample with bright faceting."},
 {id:12,name:"Ceylon Moonstone",category:"Moonstone",price:45000,carat:6.20,color:"White with Blue Sheen",clarity:"Translucent",cut:"Cabochon",treatment:"Not Specified",origin:"Sri Lanka",certificate:"GIC-CG-0012",stock:1,image:"images/gems/moonstone.svg",featured:false,description:"A moonstone sample showing a soft blue adularescent effect."}
];

const varietyInfo = [
 {category:"SAPPHIRE",name:"Blue Sapphire",symbol:"✦",description:"One of the most recognisable Ceylon gemstones, valued for its blue colour and overall quality characteristics."},
 {category:"SAPPHIRE",name:"Padparadscha",symbol:"◇",description:"A distinctive pink-orange sapphire colour range traditionally associated with exceptional rarity and desirability."},
 {category:"CHRYSOBERYL",name:"Cat's Eye",symbol:"◈",description:"Chrysoberyl cat's eye is known for its chatoyancy, producing a bright band across a cabochon stone."},
 {category:"CORUNDUM",name:"Star Sapphire",symbol:"✧",description:"Asterism can create a star-like optical effect, especially visible across a smooth cabochon surface."},
 {category:"BERYL",name:"Alexandrite",symbol:"◐",description:"A famous colour-change gem, typically showing different colours under different lighting conditions."},
 {category:"OTHER GEMS",name:"Garnet, Spinel & Tourmaline",symbol:"◆",description:"Sri Lankan collections can also feature attractive garnets, spinels, tourmalines, zircons, topaz and other coloured stones."}
];

function money(value){return `${SITE_CONFIG.currency} ${Number(value).toLocaleString("en-LK")}`;}
function getGem(id){return gems.find(g=>g.id===Number(id));}
