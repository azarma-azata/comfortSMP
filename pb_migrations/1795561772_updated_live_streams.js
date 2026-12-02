/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3652877959")

  // update collection data
  unmarshal({
    "indexes": [
      "CREATE UNIQUE INDEX `idx_l3crx2u9zm` ON `live_streams` (`member`)"
    ]
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3652877959")

  // update collection data
  unmarshal({
    "indexes": []
  }, collection)

  return app.save(collection)
})
