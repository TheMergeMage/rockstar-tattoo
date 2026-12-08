/* gallery-data.js - shared tattoo gallery image source */

var artistDisplayOrder = ['tempt', 'brian', 'martin', 'danny', 'sheylla', 'ron'];

var artistDisplayNames = {
  brian: 'Brian',
  danny: 'Danny',
  martin: 'Martin',
  ron: 'Ron',
  sheylla: 'Sheylla',
  tempt: 'Tempt',
};

var styleDisplayNames = {
  'black-grey': 'Black & Grey',
  color: 'Color',
  'fine-line': 'Fine Line',
  geometric: 'Geometric',
  realism: 'Realism',
  script: 'Script',
  traditional: 'Traditional',
};

var galleryImages = [
  { src: 'assets/images/Artist-Tempt/Tempt_Hummingbird_before-and-after.jpg', alt: 'Hummingbird tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'realism', tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Tempt/Tempt_Daisy_Anchor.jpg', alt: 'Daisy anchor tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'traditional', showcase: true, tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Tempt/Tempt_Aries.jpg', alt: 'Aries zodiac tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'geometric', tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Tempt/Tempt_Skulls.jpg', alt: 'Skulls tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'black-grey', tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Tempt/Tempt_Colored_Garden.jpg', alt: 'Colored garden tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'color', tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Tempt/Tempt_Peonies.jpg', alt: 'Peonies tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'color', tags: ['show-homepage', 'show-carousel'] },
  { src: 'assets/images/Artist-Tempt/Tempt_Koi.jpg', alt: 'Koi fish tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'traditional', tags: ['show-homepage', 'show-carousel'] },
  { src: 'assets/images/Artist-Tempt/Tempt_Snake_Sleeve.jpg', alt: 'Snake sleeve tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'black-grey', styleTags: ['traditional'] },
  { src: 'assets/images/Artist-Tempt/Tempt+3_pic_sleeve.jpg', alt: 'Multi-image sleeve tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'geometric' },
  { src: 'assets/images/Artist-Tempt/Tempt_New_3976.jpg', alt: 'Floral figure tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'black-grey' },
  { src: 'assets/images/Artist-Tempt/Tempt_Dragon_Back.jpg', alt: 'Dragon back tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'traditional' },
  { src: 'assets/images/Artist-Tempt/Tempt_Seahorse_Sleeve.jpg', alt: 'Seahorse sleeve tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'black-grey' },
  { src: 'assets/images/Artist-Tempt/Tempt_Chain_Sword.jpg', alt: 'Chain and sword tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'black-grey' },
  { src: 'assets/images/Artist-Tempt/Tempt_Dark_Sleeve.jpg', alt: 'Dark sleeve tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'black-grey' },
  { src: 'assets/images/Artist-Tempt/Tempt_Ornamental_Hand.jpg', alt: 'Ornamental hand tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'black-grey', styleTags: ['geometric'] },
  { src: 'assets/images/Artist-Tempt/Tempt_Adrian_Script.jpg', alt: 'Adrian script tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'script' },
  { src: 'assets/images/Artist-Tempt/Tempt_Skeleton_Figure.jpg', alt: 'Skeleton figure tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'black-grey', showcase: true, tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Tempt/Tempt_Woman_Portrait.jpg', alt: 'Woman portrait tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'black-grey', styleTags: ['realism'], tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Tempt/Tempt_Haunted_House.jpg', alt: 'Haunted house tattoo by Tempt', artist: 'tempt', artistName: 'Tempt', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Skeleton.JPEG', alt: 'Skeleton tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey', showcase: true, tags: ['show-homepage', 'show-carousel'] },
  { src: 'assets/images/Artist-Martin/Martin_Mini_Skull_Lady.JPEG', alt: 'Mini skull lady tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Eye.JPG', alt: 'Eye tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Strength_Script.jpg', alt: 'Strength script tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'script' },
  { src: 'assets/images/Artist-Martin/Martin_Pink_Butterfly.jpg', alt: 'Pink butterfly tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color' },
  { src: 'assets/images/Artist-Martin/Martin_Portrait_Coverup.jpg', alt: 'Portrait coverup tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'realism' },
  { src: 'assets/images/Artist-Martin/Martin_Dolphin_Floral.jpg', alt: 'Dolphin floral tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color' },
  { src: 'assets/images/Artist-Martin/Martin_Green_Mask_Portrait.jpg', alt: 'Green mask portrait tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color' },
  { src: 'assets/images/Artist-Martin/Martin_Rose_Shoulder_Piece.jpg', alt: 'Rose shoulder tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey', styleTags: ['traditional'] },
  { src: 'assets/images/Artist-Martin/Martin_Eagle_Wolf.jpg', alt: 'Eagle and wolf tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Cross_Arm_Piece.jpg', alt: 'Cross arm tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Minnie_Love.jpg', alt: 'Minnie love tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color' },
  { src: 'assets/images/Artist-Martin/Martin_Floral_Arm_Piece.jpg', alt: 'Floral arm tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey', tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Martin/Martin_Geometric_Cross.jpg', alt: 'Geometric cross tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'geometric' },
  { src: 'assets/images/Artist-Martin/Martin_Poker_Chips_Clover.jpg', alt: 'Poker chips and clover tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color' },
  { src: 'assets/images/Artist-Martin/Martin_Orange_Butterfly.jpg', alt: 'Orange butterfly tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color', styleTags: ['traditional'] },
  { src: 'assets/images/Artist-Martin/Martin_Pink_Dolphin.jpg', alt: 'Pink dolphin tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color' },
  { src: 'assets/images/Artist-Martin/Martin_Rose_Clock_Forearm.jpg', alt: 'Rose and clock forearm tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color' },
  { src: 'assets/images/Artist-Martin/Martin_Superman_Emblem.jpg', alt: 'Superman emblem tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'geometric' },
  { src: 'assets/images/Artist-Martin/Martin_Behind_Ear_Rose.jpg', alt: 'Behind the ear rose tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color' },
  { src: 'assets/images/Artist-Martin/Martin_Rose_Forearm.jpg', alt: 'Rose forearm tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey', styleTags: ['traditional'] },
  { src: 'assets/images/Artist-Martin/Martin_Floral_Name_Sleeve.jpg', alt: 'Floral name sleeve tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Portrait_Clock.jpg', alt: 'Portrait and clock tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Phoenix_Forearm.jpg', alt: 'Phoenix forearm tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Rose_Pair.jpg', alt: 'Rose pair tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color' },
  { src: 'assets/images/Artist-Martin/Martin_Samurai_Linework.jpg', alt: 'Samurai linework tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Sugar_Skull_Portrait.jpg', alt: 'Sugar skull portrait tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color' },
  { src: 'assets/images/Artist-Martin/Martin_Red_Rose_Hand.jpg', alt: 'Red rose hand tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color', tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Martin/Martin_Skull_Fedora.jpg', alt: 'Skull fedora tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Lily_Floral.jpg', alt: 'Lily floral tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color' },
  { src: 'assets/images/Artist-Martin/Martin_Venom_Portrait.jpg', alt: 'Venom portrait tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color', styleTags: ['realism'] },
  { src: 'assets/images/Artist-Martin/Martin_Skull_Sleeve.jpg', alt: 'Skull sleeve tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Shoulder_Floral.jpg', alt: 'Shoulder floral tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Tiger_Portrait.jpg', alt: 'Tiger portrait tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'realism', showcase: true, tags: ['show-homepage', 'show-carousel'] },
  { src: 'assets/images/Artist-Martin/Martin_Eagle_Color.jpg', alt: 'Color eagle tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color' },
  { src: 'assets/images/Artist-Martin/Martin_Memorial_Heart.jpg', alt: 'Memorial heart tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Eagle_Rose_Script.jpg', alt: 'Eagle rose script tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'script' },
  { src: 'assets/images/Artist-Martin/Martin_Rose_Name.jpg', alt: 'Rose name tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Small_Rose_Script.jpg', alt: 'Small rose script tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'script' },
  { src: 'assets/images/Artist-Martin/Martin_Matching_Rose_Hands.jpg', alt: 'Matching rose hand tattoos by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Rose_Name_Forearm.jpg', alt: 'Rose name forearm tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color' },
  { src: 'assets/images/Artist-Martin/Martin_Cultural_Masks.jpg', alt: 'Cultural masks tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey', showcase: true, tags: ['show-homepage', 'show-carousel'] },
  { src: 'assets/images/Artist-Martin/Martin_Snake_Rose.jpg', alt: 'Snake and rose tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'traditional' },
  { src: 'assets/images/Artist-Martin/Martin_Angel_Backpiece.jpg', alt: 'Angel backpiece tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey', tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Martin/Martin_Color_Elephant.jpg', alt: 'Color elephant tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color' },
  { src: 'assets/images/Artist-Martin/Martin_Skull_Palms.jpg', alt: 'Skull and palms tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Samurai_Backpiece.jpg', alt: 'Samurai backpiece tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'traditional', tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Martin/Martin_Black_Butterfly.jpg', alt: 'Black butterfly tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Anchor.jpg', alt: 'Anchor tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'traditional' },
  { src: 'assets/images/Artist-Martin/Martin_Flamingo.jpg', alt: 'Flamingo tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color' },
  { src: 'assets/images/Artist-Martin/Martin_Flaming_Dice.jpg', alt: 'Flaming dice tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'traditional' },
  { src: 'assets/images/Artist-Martin/Martin_Back_Ornamental.jpg', alt: 'Back ornamental tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey', styleTags: ['geometric'] },
  { src: 'assets/images/Artist-Martin/Martin_Floral_Script_Arm.jpg', alt: 'Floral script arm tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'script' },
  { src: 'assets/images/Artist-Martin/Martin_Ornamental_Color.jpg', alt: 'Ornamental color tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color', styleTags: ['geometric'] },
  { src: 'assets/images/Artist-Martin/Martin_Scroll_Forearm.jpg', alt: 'Scroll forearm tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Hand_Rose.jpg', alt: 'Hand rose tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Statue_Portrait.jpg', alt: 'Statue portrait tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey', styleTags: ['realism'] },
  { src: 'assets/images/Artist-Martin/Martin_Woman_Portrait.jpg', alt: 'Woman portrait tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey', styleTags: ['realism'] },
  { src: 'assets/images/Artist-Martin/Martin_Interstate_Eagle.jpg', alt: 'Interstate eagle tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Martin/Martin_Pumpkin_Candy.jpg', alt: 'Pumpkin candy tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'color' },
  { src: 'assets/images/Artist-Martin/Martin_Skull_Portrait.jpg', alt: 'Skull portrait tattoo by Martin', artist: 'martin', artistName: 'Martin', style: 'black-grey' },
  { src: 'assets/images/Artist-Brian/Brian_Lion.jpg', alt: 'Lion color tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'color', styleTags: ['realism'], tags: ['show-homepage', 'show-carousel'] },
  { src: 'assets/images/Artist-Brian/Brian_Dragon_Star.jpg', alt: 'Dragon and star color tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'color', styleTags: ['geometric', 'traditional'], showcase: true, tags: ['show-homepage', 'show-carousel'] },
  { src: 'assets/images/Artist-Brian/Brian_Colored_Rose.jpg', alt: 'Colored rose tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'color', styleTags: ['traditional'] },
  { src: 'assets/images/Artist-Brian/Brian_Dove.jpg', alt: 'Dove tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'black-grey', tags: ['show-homepage', 'show-carousel'] },
  { src: 'assets/images/Artist-Brian/Brian_Princess.jpg', alt: 'Princess tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'color' },
  { src: 'assets/images/Artist-Brian/Brian_Dia_de_los_Muertos.jpg', alt: 'Dia de los Muertos color tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'color' },
  { src: 'assets/images/Artist-Brian/Brian_Colored_Hummingbird.jpg', alt: 'Colored hummingbird tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'color' },
  { src: 'assets/images/Artist-Brian/Brian+Colored+Spring.jpg', alt: 'Colored spring flower tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'color' },
  { src: 'assets/images/Artist-Brian/Brian_Red_Snake.jpg', alt: 'Red snake tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'color', styleTags: ['traditional'], showcase: true, tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Brian/Brian_Rose.jpg', alt: 'Rose tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'color', styleTags: ['traditional'] },
  { src: 'assets/images/Artist-Brian/Brian_Cityscape.jpg', alt: 'Cityscape tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'black-grey' },
  { src: 'assets/images/Artist-Brian/Brian_Chicano_Skull.jpg', alt: 'Chicano skull tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'black-grey' },
  { src: 'assets/images/Artist-Brian/Brian_Color_Portrait.jpg', alt: 'Color portrait tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'color', styleTags: ['realism'], tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Brian/Brian_Landscape_Leg_Sleeves.jpg', alt: 'Landscape leg sleeve tattoos by Brian', artist: 'brian', artistName: 'Brian', style: 'color' },
  { src: 'assets/images/Artist-Brian/Brian_Mountain_Landscape.jpg', alt: 'Mountain landscape tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'color' },
  { src: 'assets/images/Artist-Brian/Brian_Angel.jpg', alt: 'Angel tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'black-grey' },
  { src: 'assets/images/Artist-Brian/Brian_Mermaid.jpg', alt: 'Mermaid tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'color', showcase: true, tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Brian/Brian_Floral_Color.jpg', alt: 'Floral color tattoo by Brian', artist: 'brian', artistName: 'Brian', style: 'color' },
  { src: 'assets/images/Artist-Danny/Danny_IMG01.jpg', alt: 'Ornamental forearm tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'geometric' },
  { src: 'assets/images/Artist-Danny/Danny_IMG02.jpg', alt: 'Floral hand tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'black-grey', styleTags: ['geometric'] },
  { src: 'assets/images/Artist-Danny/Danny_IMG03.jpg', alt: 'Snake wrist tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'traditional' },
  { src: 'assets/images/Artist-Danny/Danny_IMG04.jpg', alt: 'Skull forearm tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'black-grey' },
  { src: 'assets/images/Artist-Danny/Danny_IMG05.jpg', alt: 'Theater mask tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'black-grey', showcase: true },
  { src: 'assets/images/Artist-Danny/Danny_IMG06.jpg', alt: 'Black and grey hand tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'black-grey', styleTags: ['geometric'], tags: ['show-homepage', 'show-carousel'] },
  { src: 'assets/images/Artist-Danny/Danny_IMG07.jpg', alt: 'Lily flower tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'black-grey' },
  { src: 'assets/images/Artist-Danny/Danny_IMG08.jpg', alt: 'Dagger tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'traditional' },
  { src: 'assets/images/Artist-Danny/Danny_IMG09.jpg', alt: 'Butterfly tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'black-grey', tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Danny/Danny_IMG10.jpg', alt: 'Cross memorial tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'black-grey' },
  { src: 'assets/images/Artist-Danny/Danny_IMG11.jpg', alt: 'Color rose tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'color', styleTags: ['traditional'] },
  { src: 'assets/images/Artist-Danny/Danny_IMG12.jpg', alt: 'Color character tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'color' },
  { src: 'assets/images/Artist-Danny/Danny_IMG13.jpg', alt: 'Color floral figure tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'color', showcase: true, tags: ['show-homepage', 'show-carousel'] },
  { src: 'assets/images/Artist-Danny/Danny_IMG14.jpg', alt: 'Color forearm tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'color' },
  { src: 'assets/images/Artist-Danny/Danny_IMG15.jpg', alt: 'Branch tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'black-grey', tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Danny/Danny_IMG16.jpg', alt: 'Shamrock tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'color' },
  { src: 'assets/images/Artist-Danny/Danny_IMG17.jpg', alt: 'Anchor tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'traditional' },
  { src: 'assets/images/Artist-Danny/Danny_IMG18.jpg', alt: 'Color skull tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'color', showcase: true, tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Danny/Danny_IMG19.jpg', alt: 'Anchor and flowers tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'color', styleTags: ['traditional'] },
  { src: 'assets/images/Artist-Danny/Danny_IMG20.jpg', alt: 'Color floral tattoo by Danny', artist: 'danny', artistName: 'Danny', style: 'color', showcase: true, tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_5521.jpg', alt: 'Symmetrical black and grey celestial back tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'black-grey', styleTags: ['fine-line', 'geometric'], showcase: true, tags: ['show-homepage'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_7130.jpg', alt: 'Color phoenix, woman, and rose forearm tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'color', tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_5323.jpg', alt: 'Red fine-line rose and foliage foot tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'fine-line', styleTags: ['color'], tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_0415.jpg', alt: 'Abstract fine-line sun, stars, and wave shoulder tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'fine-line', styleTags: ['geometric'], tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_0395.jpg', alt: 'Black and grey Tupac portrait forearm tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'realism', styleTags: ['black-grey'], showcase: true, tags: ['show-homepage', 'show-carousel'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_22273158-c555-423d-8c66-6423ab580fb6.jpg', alt: 'Fine-line script and crescent moon tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'script', styleTags: ['fine-line'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_6BA6349F-0D70-4546-B29D-D7670EE5F3F8.jpg', alt: 'Color transgender pride heart tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'color', styleTags: ['fine-line'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_8f060631-1734-4c62-9f85-af1acdfa8574.jpg', alt: 'Fine-line bow and arrow leg tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'fine-line', styleTags: ['geometric'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_BE77792D-9D65-4F4A-BF28-77FA04D50ADB.jpg', alt: 'Small outline heart wrist tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'fine-line' },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_1515.jpg', alt: 'Abstract crescent moon and stars back tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'fine-line', styleTags: ['geometric'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_1524.jpg', alt: 'Small fine-line butterfly arm tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'fine-line' },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_5859.jpg', alt: 'Small black and grey cherry tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'fine-line', styleTags: ['black-grey'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_6749.jpg', alt: 'Black and grey money bag tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'black-grey' },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_7229.jpg', alt: 'Small red fine-line giraffe tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'fine-line', styleTags: ['color'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_7522.jpg', alt: 'Small red outline heart tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'fine-line', styleTags: ['color'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_7588.jpg', alt: 'Black and grey alien character arm tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'black-grey', styleTags: ['traditional'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_7591.jpg', alt: 'Fine-line floral memorial script tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'script', styleTags: ['fine-line', 'black-grey'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_7610.jpg', alt: 'Black and grey eye and hands ankle tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'black-grey', styleTags: ['fine-line'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_7651.jpg', alt: 'Blue flaming skull tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'color', styleTags: ['traditional'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_7737.jpg', alt: 'Fine-line Vale script tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'script', styleTags: ['fine-line'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_7878.jpg', alt: 'Small red ladybug tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'color', styleTags: ['fine-line'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_7920.jpg', alt: 'Small ace of hearts tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'fine-line' },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_7948.jpg', alt: 'Black and grey rose hand tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'black-grey', styleTags: ['traditional'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_8073.jpg', alt: 'Black and grey geometric portrait forearm tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'black-grey', styleTags: ['geometric', 'realism'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_8444.jpg', alt: 'Fine-line bow and arrow forearm tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'fine-line', styleTags: ['geometric'] },
  { src: 'assets/images/Artist-Sheylla/Sheylla_IMG_8917.jpg', alt: 'Fine-line instinct quote collarbone tattoo by Sheylla', artist: 'sheylla', artistName: 'Sheylla', style: 'script', styleTags: ['fine-line'] },
  { src: 'assets/images/Artist-Ron/Ron_Three_Cherubs.webp', alt: 'Black and grey forearm tattoo of three cherubs by Ron', artist: 'ron', artistName: 'Ron', style: 'black-grey', showcase: true, tags: ['show-homepage', 'show-carousel'] },
  { src: 'assets/images/Artist-Ron/Ron_Sasuke.webp', alt: 'Black and grey Sasuke forearm tattoo by Ron', artist: 'ron', artistName: 'Ron', style: 'black-grey', showcase: true, tags: ['show-homepage', 'show-carousel'] },
  { src: 'assets/images/Artist-Ron/Ron_Witch_and_Cat.webp', alt: 'Color witch and cat upper-arm tattoo by Ron', artist: 'ron', artistName: 'Ron', style: 'color', tags: ['show-homepage', 'show-carousel'] },
  { src: 'assets/images/Artist-Ron/Ron_Judy_Garland_Portrait.webp', alt: 'Judy Garland portrait and signature tattoo by Ron', artist: 'ron', artistName: 'Ron', style: 'realism', styleTags: ['black-grey', 'script'], tags: ['show-carousel'] },
  { src: 'assets/images/Artist-Ron/Ron_Route_66.webp', alt: 'Color Route 66 tattoo with a hot rod and a green monster by Ron', artist: 'ron', artistName: 'Ron', style: 'color' },
  { src: 'assets/images/Artist-Ron/Ron_Veiled_Portrait.webp', alt: 'Black and grey portrait of a veiled woman on the hand by Ron', artist: 'ron', artistName: 'Ron', style: 'realism', styleTags: ['black-grey'] },
  { src: 'assets/images/Artist-Ron/Ron_Red_Flower.webp', alt: 'Red and black flower forearm tattoo by Ron', artist: 'ron', artistName: 'Ron', style: 'color' },
  { src: 'assets/images/Artist-Ron/Ron_Pennywise.webp', alt: 'Black and grey Pennywise shoulder tattoo by Ron', artist: 'ron', artistName: 'Ron', style: 'realism', styleTags: ['black-grey'] },
  { src: 'assets/images/Artist-Ron/Ron_Butterflies.webp', alt: 'Black and grey butterfly tattoos across the hand and wrist by Ron', artist: 'ron', artistName: 'Ron', style: 'black-grey' },
  { src: 'assets/images/Artist-Ron/Ron_Flytrap_Bouquet.webp', alt: 'Color bouquet of Venus flytraps tattooed on the back of the head by Ron', artist: 'ron', artistName: 'Ron', style: 'color' },
  { src: 'assets/images/Artist-Ron/Ron_Nikola_Tesla_Portrait.webp', alt: 'Nikola Tesla portrait tattoo with colored lightning by Ron', artist: 'ron', artistName: 'Ron', style: 'realism', styleTags: ['color'] },
  { src: 'assets/images/Artist-Ron/Ron_Doberman.webp', alt: 'Black and grey Doberman forearm tattoo by Ron', artist: 'ron', artistName: 'Ron', style: 'realism', styleTags: ['black-grey'] },
  { src: 'assets/images/Artist-Ron/Ron_Praying_Woman_and_Rose.webp', alt: 'Black and grey tattoo of a praying woman beneath a rose by Ron', artist: 'ron', artistName: 'Ron', style: 'black-grey' },
  { src: 'assets/images/Artist-Ron/Ron_Skull_and_Heart.webp', alt: 'Skull shaded inside an ornate flaming heart tattoo by Ron', artist: 'ron', artistName: 'Ron', style: 'black-grey' },
  { src: 'assets/images/Artist-Ron/Ron_Gramophone.webp', alt: 'Gramophone tattoo with musical notes and a rose by Ron', artist: 'ron', artistName: 'Ron', style: 'black-grey' },
  { src: 'assets/images/Artist-Ron/Ron_Cassette_Tape.webp', alt: 'Cassette tattoo with loose tape forming a heart by Ron', artist: 'ron', artistName: 'Ron', style: 'black-grey' },
  { src: 'assets/images/Artist-Ron/Ron_Lettering_and_Lowrider.webp', alt: 'Black and grey lettering and lowrider tattoo by Ron', artist: 'ron', artistName: 'Ron', style: 'script', styleTags: ['black-grey'] },
  { src: 'assets/images/Artist-Ron/Ron_Feathered_Headdress_Portrait.webp', alt: 'Black and grey forearm portrait with a feathered headdress by Ron', artist: 'ron', artistName: 'Ron', style: 'realism', styleTags: ['black-grey'] },
  { src: 'assets/images/Artist-Ron/Ron_Calf_Portrait.webp', alt: 'Black and grey portrait of a woman on the calf by Ron', artist: 'ron', artistName: 'Ron', style: 'realism', styleTags: ['black-grey'] },
  { src: 'assets/images/Artist-Ron/Ron_Dog_Hand_Portrait.webp', alt: 'Black and grey dog portrait tattoo on the hand by Ron', artist: 'ron', artistName: 'Ron', style: 'realism', styleTags: ['black-grey'] },
  { src: 'assets/images/Artist-Ron/Ron_Eagle.webp', alt: 'Black and grey eagle tattoo on the thigh by Ron', artist: 'ron', artistName: 'Ron', style: 'black-grey', styleTags: ['realism'] },
  { src: 'assets/images/Artist-Ron/Ron_Dinosaur.webp', alt: 'Shaded tyrannosaur tattoo by Ron', artist: 'ron', artistName: 'Ron', style: 'black-grey' },
  { src: 'assets/images/Artist-Ron/Ron_Jesus_and_Cross.webp', alt: 'Black and grey Jesus portrait with a cross by Ron', artist: 'ron', artistName: 'Ron', style: 'realism', styleTags: ['black-grey'] },
  { src: 'assets/images/Artist-Ron/Ron_Sphynx_Cat.webp', alt: 'Sphynx cat portrait tattoo with angular accents by Ron', artist: 'ron', artistName: 'Ron', style: 'realism', styleTags: ['geometric'] },
];

function hasGalleryTag(img, tag) {
  return Array.isArray(img.tags) && img.tags.indexOf(tag) !== -1;
}

function hasStyleTag(img, style) {
  return Array.isArray(img.styleTags) && img.styleTags.indexOf(style) !== -1;
}

function imageMatchesStyle(img, style) {
  return img.style === style || hasStyleTag(img, style);
}

function getGalleryThumbnailSrc(src) {
  return src.replace('assets/images/', 'assets/images/gallery-thumbs/');
}

function shuffleGalleryImages(images) {
  var shuffled = images.slice();

  for (var i = shuffled.length - 1; i > 0; i -= 1) {
    var j = Math.floor(Math.random() * (i + 1));
    var current = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = current;
  }

  return shuffled;
}

function getGalleryImagesByArtist(artist) {
  if (artist === 'all') return galleryImages.slice();
  return galleryImages.filter(function (img) { return img.artist === artist; });
}

function getGalleryImagesByTag(tag) {
  return galleryImages.filter(function (img) { return hasGalleryTag(img, tag); });
}

function getGalleryStyles() {
  var styles = [];

  function addStyle(style) {
    if (style && styles.indexOf(style) === -1) {
      styles.push(style);
    }
  }

  galleryImages.forEach(function (img) {
    addStyle(img.style);

    if (Array.isArray(img.styleTags)) {
      img.styleTags.forEach(addStyle);
    }
  });

  return styles.sort(function (a, b) {
    var labelA = styleDisplayNames[a] || a;
    var labelB = styleDisplayNames[b] || b;
    return labelA.localeCompare(labelB);
  });
}

function getHomepageGalleryImages() {
  var homepageImages = shuffleGalleryImages(getGalleryImagesByTag('show-homepage'));
  var homepageArtistCount = artistDisplayOrder.filter(function (artist) {
    return homepageImages.some(function (img) { return img.artist === artist; });
  }).length;
  var targetCount = Math.max(12, homepageArtistCount * 2);
  return getBalancedGalleryImagesByArtist(homepageImages).slice(0, targetCount);
}

function getBalancedGalleryImagesByArtist(images) {
  var grouped = {};
  var balanced = [];
  var hasImages = true;

  artistDisplayOrder.forEach(function (artist) {
    grouped[artist] = images.filter(function (img) { return img.artist === artist; });
  });

  while (hasImages) {
    hasImages = false;

    artistDisplayOrder.forEach(function (artist) {
      if (grouped[artist] && grouped[artist].length) {
        balanced.push(grouped[artist].shift());
        hasImages = true;
      }
    });
  }

  return balanced;
}

function getGalleryArtistCounts(images) {
  return images.reduce(function (counts, img) {
    counts[img.artist] = (counts[img.artist] || 0) + 1;
    return counts;
  }, {});
}

function getNextCarouselPaddingImage(images, selectedSrcs) {
  var counts = getGalleryArtistCounts(images);
  var fewestCount = null;
  var artistsByNeed = artistDisplayOrder.slice().sort(function (a, b) {
    var countA = counts[a] || 0;
    var countB = counts[b] || 0;

    if (countA !== countB) return countA - countB;
    return artistDisplayOrder.indexOf(a) - artistDisplayOrder.indexOf(b);
  });

  if (artistsByNeed.length) {
    fewestCount = counts[artistsByNeed[0]] || 0;
  }

  for (var i = 0; i < artistsByNeed.length; i += 1) {
    var artist = artistsByNeed[i];
    var artistCount = counts[artist] || 0;
    if (fewestCount !== null && artistCount > fewestCount) break;

    var artistCandidate = galleryImages.find(function (img) {
      return img.artist === artist && selectedSrcs.indexOf(img.src) === -1;
    });

    if (artistCandidate) return artistCandidate;
  }

  return galleryImages.find(function (img) {
    return selectedSrcs.indexOf(img.src) === -1;
  }) || null;
}

function normalizeCarouselImageCount(images, minimumCount) {
  var normalized = images.slice();
  var selectedSrcs = normalized.map(function (img) { return img.src; });

  while (normalized.length < (minimumCount || 0) || normalized.length % 4 !== 0) {
    var nextImage = getNextCarouselPaddingImage(normalized, selectedSrcs);
    if (!nextImage) break;

    normalized.push(nextImage);
    selectedSrcs.push(nextImage.src);
  }

  return normalized.slice(0, normalized.length - (normalized.length % 4));
}

function getHomepageCarouselImages() {
  var carouselImages = getGalleryImagesByTag('show-carousel');
  var balancedImages = getBalancedGalleryImagesByArtist(carouselImages.length ? carouselImages : galleryImages);
  // Keep the established 36-image baseline and add one complete four-image
  // slide as each artist joins the directory, preserving the carousel rhythm.
  var minimumCarouselCount = Math.max(36, 36 + Math.max(0, artistDisplayOrder.length - 5) * 4);
  return normalizeCarouselImageCount(balancedImages, minimumCarouselCount);
}

function getShowcaseImages() {
  return artistDisplayOrder.reduce(function (images, artist) {
    return images.concat(galleryImages.filter(function (img) {
      return img.artist === artist && img.showcase;
    }));
  }, []);
}

function createGalleryLink(img, options) {
  var settings = options || {};
  var a = document.createElement('a');
  a.href = img.src;
  a.className = settings.className || 'gallery-item glightbox';
  a.dataset.artist = img.artist;
  a.dataset.style = img.style;

  if (settings.galleryName) {
    a.dataset.gallery = settings.galleryName;
  }

  if (typeof settings.imageIndex === 'number') {
    a.dataset.imageIndex = String(settings.imageIndex);
  }

  if (settings.contextLabel) {
    a.dataset.lightboxContext = settings.contextLabel;
  }

  var image = document.createElement('img');
  image.src = settings.thumbnail || getGalleryThumbnailSrc(img.src);
  image.alt = img.alt;
  image.loading = settings.loading || 'lazy';
  image.decoding = 'async';

  a.appendChild(image);
  return a;
}

function getLightboxIndex(eventData, lightbox) {
  if (eventData && eventData.current && typeof eventData.current.index === 'number') {
    return eventData.current.index;
  }

  if (lightbox && typeof lightbox.index === 'number') {
    return lightbox.index;
  }

  return 0;
}

function setupLightboxContextBadge(lightbox, selector) {
  var triggers = [];
  var badgeObserver = null;

  function refreshTriggers() {
    triggers = Array.prototype.slice.call(document.querySelectorAll(selector));
  }

  function getBadge() {
    var container = document.querySelector('.glightbox-container');
    if (!container) return null;

    var badge = container.querySelector('.glightbox-context-badge');
    if (!badge) {
      badge = document.createElement('div');
      badge.className = 'glightbox-context-badge';
      badge.setAttribute('aria-hidden', 'true');
      container.appendChild(badge);
    }

    return badge;
  }

  function getCurrentSlideIndex() {
    var slides = Array.prototype.slice.call(document.querySelectorAll('.glightbox-container .gslide'));
    var current = document.querySelector('.glightbox-container .gslide.current');
    var index = slides.indexOf(current);

    return index >= 0 ? index : null;
  }

  function updateBadge(eventData) {
    var badge = getBadge();
    if (!badge) return;

    var index = getCurrentSlideIndex();
    if (index === null) {
      index = getLightboxIndex(eventData, lightbox);
    }

    var trigger = triggers[index];
    var label = trigger ? trigger.dataset.lightboxContext : '';

    badge.textContent = label || '';
    badge.hidden = !label;
  }

  function queueBadgeUpdate(eventData) {
    window.requestAnimationFrame(function () {
      updateBadge(eventData);
      window.setTimeout(function () {
        updateBadge(eventData);
      }, 80);
      window.setTimeout(function () {
        updateBadge(eventData);
      }, 300);
    });
  }

  function observeBadgeContext() {
    var container = document.querySelector('.glightbox-container');
    if (!container || typeof MutationObserver === 'undefined') return;

    if (badgeObserver) badgeObserver.disconnect();

    badgeObserver = new MutationObserver(function () {
      queueBadgeUpdate();
    });

    badgeObserver.observe(container, {
      attributes: true,
      attributeFilter: ['class', 'src'],
      subtree: true,
    });
  }

  refreshTriggers();

  lightbox.on('open', function (eventData) {
    refreshTriggers();
    queueBadgeUpdate(eventData);
    window.setTimeout(observeBadgeContext, 0);
  });

  lightbox.on('slide_changed', queueBadgeUpdate);

  lightbox.on('close', function () {
    if (badgeObserver) {
      badgeObserver.disconnect();
      badgeObserver = null;
    }

    var badge = document.querySelector('.glightbox-context-badge');
    if (badge) badge.remove();
  });
}

function initImageLightbox(selector, options) {
  var settings = options || {};
  if (typeof GLightbox === 'undefined') return null;

  var lightbox = GLightbox({
    selector: selector,
    touchNavigation: true,
    closeOnOutsideClick: true,
    keyboardNavigation: true,
    loop: true,
  });

  if (settings.contextBadge) {
    setupLightboxContextBadge(lightbox, selector);
  }

  return lightbox;
}

function setupArtistStickyControls(artist, grid) {
  var page = document.querySelector('.artist-detail-page');
  var controls = document.querySelector('[data-artist-sticky-controls]');
  var shell = document.querySelector('[data-artist-sticky-shell]');
  var profile = document.querySelector('.artist-profile');
  if (!page || !controls || !shell || !grid || !profile) return;

  var artistName = page.dataset.artistName || artistDisplayNames[artist] || '';
  var nameLabel = controls.querySelector('[data-artist-sticky-name]');
  if (nameLabel && artistName) nameLabel.textContent = artistName;

  var frameRequested = false;

  function getStickyTop() {
    var header = document.querySelector('.site-header');
    if (!header) return 0;

    return Math.max(0, Math.round(header.getBoundingClientRect().bottom));
  }

  function setStickyPosition(stickyTop) {
    controls.style.setProperty('--artist-sticky-top', stickyTop + 'px');
    controls.style.setProperty('--artist-sticky-left', Math.max(0, Math.round(shell.getBoundingClientRect().left)) + 'px');
  }

  function updateLabelFit() {
    controls.classList.remove('is-compact-label', 'is-tight-label');

    if (!controls.classList.contains('is-portfolio-sticky-context')) return;

    if (controls.scrollWidth > controls.clientWidth + 1) {
      controls.classList.add('is-compact-label');
    }

    if (controls.scrollWidth > controls.clientWidth + 1) {
      controls.classList.add('is-tight-label');
    }
  }

  function updateControls() {
    var stickyTop = getStickyTop();
    var shouldStick = shell.getBoundingClientRect().top <= stickyTop;
    var hasPortfolioContext = profile.getBoundingClientRect().bottom <= stickyTop;

    setStickyPosition(stickyTop);
    controls.classList.toggle('is-stuck', shouldStick);
    controls.classList.toggle('is-portfolio-sticky-context', hasPortfolioContext);
    updateLabelFit();
  }

  function requestUpdate() {
    if (frameRequested) return;

    frameRequested = true;
    window.requestAnimationFrame(function () {
      frameRequested = false;
      updateControls();
    });
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  updateControls();
}

function setupArtistBioToggles() {
  document.querySelectorAll('[data-artist-bio-toggle]').forEach(function (button) {
    var bioId = button.getAttribute('aria-controls');
    var bio = bioId ? document.getElementById(bioId) : null;
    if (!bio) {
      var profileCopy = button.closest('.artist-profile-copy');
      bio = profileCopy ? profileCopy.querySelector('[data-artist-bio]') : null;
    }

    if (!bio) return;

    button.addEventListener('click', function () {
      var isExpanded = button.getAttribute('aria-expanded') === 'true';
      var shouldExpand = !isExpanded;

      bio.classList.toggle('is-expanded', shouldExpand);
      button.setAttribute('aria-expanded', shouldExpand ? 'true' : 'false');
      button.textContent = shouldExpand ? 'Click to collapse' : 'Click to expand';
      window.dispatchEvent(new Event('resize'));
    });
  });
}

function renderArtistGallery(artist, galleryName) {
  document.addEventListener('DOMContentLoaded', function () {
    var grid = document.getElementById('gallery-grid');
    if (!grid) return;

    var lightboxClass = galleryName + '-lightbox';

    getGalleryImagesByArtist(artist).forEach(function (img) {
      grid.appendChild(createGalleryLink(img, {
        className: 'gallery-item glightbox ' + lightboxClass,
        galleryName: galleryName,
      }));
    });

    initImageLightbox('.' + lightboxClass);
    setupArtistBioToggles();
    setupArtistStickyControls(artist, grid);
  });
}
