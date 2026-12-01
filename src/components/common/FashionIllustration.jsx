const stages = [
  {
    name: 'silhouette',
    paths: [
      ['sketch-silhouette', 'M195 56c-16 2-27 15-29 34-2 23 5 47 19 59 9 8 21 12 32 10 20-3 32-22 34-49 2-28-10-49-31-53-9-2-17-2-25-1Z'],
      ['sketch-silhouette', 'M194 157c-4 17-7 27-18 36-24 5-42 20-51 43l-15 89 36 13 19-54-3 105c18 13 38 19 61 19s44-6 62-19l-3-105 19 54 36-13-15-89c-9-23-27-38-51-43-10-9-14-19-17-36'],
      ['sketch-silhouette', 'M162 389l-2 65c17 10 38 15 63 15s46-5 63-15l-2-65'],
      ['sketch-silhouette', 'M160 449l-2 106-6 101 37 3 17-144 14 144 38-3-6-101-2-106'],
      ['sketch-silhouette', 'M189 653l-1 20c-6 13-24 23-42 32-9 5-8 14 2 15l71-1c7-1 9-7 7-15l-5-51m16 0-5 51c-2 8 0 14 7 15l71 1c10-1 11-10 2-15-18-9-36-19-42-32l-1-20'],
    ],
  },
  {
    name: 'face-hair',
    paths: [
      ['sketch-hair', 'M166 100c-9-31 6-57 34-67 31-11 65 6 73 36 4 16 0 31-4 43-3-17-9-32-19-42-15 14-38 20-69 18-3 17-6 29-14 40'],
      ['sketch-hair', 'M173 80c-3 31 4 68 22 91m64-87c2 24-2 48-12 64'],
      ['sketch-face', 'M181 105c8-5 15-5 22-1m28 1c7-5 14-5 21-1'],
      ['sketch-face', 'M218 108c-3 13-6 22-11 29 5 4 10 5 16 3'],
      ['sketch-face', 'M204 151c12 8 25 8 37-1'],
      ['sketch-face', 'M190 126c2 2 4 2 6 0m49 0c2 2 4 2 6 0'],
      ['sketch-face', 'M193 184c1 8 0 15-3 22m54-22c1 8 3 15 7 22'],
    ],
  },
  {
    name: 'outfit',
    paths: [
      ['sketch-coat', 'M177 194c-20 8-34 22-42 42l-11 79 36 13 19-53-4 115c18 13 38 19 61 19s44-6 62-19l-4-115 19 53 36-13-11-79c-8-20-22-34-42-42l-30 12-30 43-29-43Z'],
      ['sketch-trousers', 'M160 449c17 10 38 15 63 15s46-5 63-15l-2 106-6 101-37 3-18-144-17 144-38-3-6-101Z'],
      ['sketch-shoes', 'M189 653l-1 20c-6 13-24 23-42 32-9 5-8 14 2 15l71-1c7-1 9-7 7-15l-5-51m16 0-5 51c-2 8 0 14 7 15l71 1c10-1 11-10 2-15-18-9-36-19-42-32l-1-20'],
      ['sketch-coat', 'M184 200c7 24 18 40 36 54m35-54c-7 24-18 40-36 54'],
    ],
  },
  {
    name: 'folds',
    paths: [
      ['sketch-detail', 'M220 254v148m-38-195 38 47 38-47'],
      ['sketch-detail', 'M169 250c30 17 62 19 101 2m-107 31c34 18 73 20 113 3'],
      ['sketch-detail', 'M184 301c22 8 47 9 70 1m-69 29c21 7 46 8 67 1m-67 29c21 7 44 7 65 1'],
      ['sketch-detail', 'M163 344l-17 50m104-50 17 50m-108 59c28 11 64 11 92 0'],
      ['sketch-detail', 'M168 485c34 13 72 14 105 1m-56 11-4 119m9-119 4 119'],
      ['sketch-detail', 'M132 293l-11 34m192-34 11 34m-157 57c8 6 15 6 23 0m68 2c8 6 15 6 23 0'],
    ],
  },
  {
    name: 'finishing',
    paths: [
      ['sketch-accessory', 'M198 207c13 7 27 7 40 0m-33 12c8 4 17 4 25 0'],
      ['sketch-accessory', 'M210 264l8 5-7 8 8 7-7 8 8 8-7 9 8 8'],
      ['sketch-accessory', 'M181 272l8 4m61-4 8-4m-76 66 8 2m57-2 8-2'],
      ['sketch-accessory', 'M152 707c17 5 39 5 64 0m-18 2 35 2m24-2 34 7'],
      ['sketch-paper-mark', 'M41 158h31m-17-15v31M346 574h25m-13-13v26M53 566h22m-11-11v22'],
      ['sketch-signature', 'M331 683c14-8 20 3 10 9 12-5 17 3 7 10m8-17 15-8-8 15 13-2'],
    ],
  },
];

const stageDelay = { silhouette: 0, 'face-hair': 0.7, outfit: 1.51, folds: 2.16, finishing: 2.92 };

export default function FashionIllustration({ animated = false, complete = false, className = '', onDrawingComplete }) {
  return (
    <svg className={`fashion-illustration ${animated ? 'fashion-illustration-animated' : 'fashion-illustration-static'} ${complete ? 'sketch-reveal-finished' : ''} ${className}`.trim()} viewBox="0 0 420 760" role="img" aria-label="Original hand-drawn editorial fashion illustration of a model in a long contemporary coat">
      <defs><linearGradient id="sketch-coat-fill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="var(--sketch-garment-light)"/><stop offset="1" stopColor="var(--sketch-garment-deep)"/></linearGradient></defs>

      {/* The figure stays unfilled until every hand-drawn layer has finished. */}
      <g className="sketch-final-fill" aria-hidden="true">
        <path className="sketch-fill sketch-skin" d="M181 74c12-21 51-22 67 4 15 24 4 69-10 89-14 18-37 23-55 8-17-15-22-45-20-68 1-13 7-25 18-33Z" />
        <path className="sketch-fill sketch-coat-fill" d="M185 194c-26 7-42 20-50 40l-10 81 36 13 20-54-5 146c25 17 68 20 101 0l-5-146 21 54 35-13-10-81c-8-20-24-33-50-40l-29 13-23 35-23-35Z" />
        <path className="sketch-fill sketch-trouser-fill" d="M166 458c29 14 74 14 111 0l-7 112-6 104-36 3-8-145-12 145-39-3 6-107Z" />
        <path className="sketch-fill sketch-shoe-fill" d="M190 671c-8 14-27 24-45 34-8 5-7 13 2 15l71-1c8-1 10-7 8-15l-6-29m8 0c8 13 28 23 48 31 10 4 10 13 0 15l-69-1c-9-1-11-7-8-15l7-28Z" />
        <path className="sketch-accent-fill" d="m168 217 50 31-18 27 14 20-13 19 17 108-37 36-6-142-20 54-36-13 10-81c8-20 22-34 39-41Z" />
      </g>

      {stages.map((stage) => (
        <g key={stage.name} className={`sketch-drawing-stage sketch-stage-${stage.name}`}>
          {stage.paths.map(([className, d], index) => (
            <path
              key={`${stage.name}-${index}`}
              className={`sketch-stroke ${className}`}
              d={d}
              pathLength="1"
              style={{ '--stage-delay': `${stageDelay[stage.name] + index * 0.055}s` }}
              onAnimationEnd={animated && stage.name === 'finishing' && index === stage.paths.length - 1 ? onDrawingComplete : undefined}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
