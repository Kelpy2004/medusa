import { medusaIntegrationTestRunner } from "@medusajs/test-utils"
import { ContainerRegistrationKeys, Modules } from "@medusajs/utils"

jest.setTimeout(50000)

medusaIntegrationTestRunner({
  testSuite: ({ dbConnection, getContainer }) => {
    describe("Link key order", () => {
      it("should dismiss and recreate a link that was stored as jsonb", async () => {
        const remoteLink = getContainer().resolve(
          ContainerRegistrationKeys.LINK
        )
        const link = {
          [Modules.PRODUCT]: { variant_id: "variant_123" },
          [Modules.PRICING]: { price_set_id: "pset_123" },
        }

        await remoteLink.create(link)

        const {
          rows: [{ stored }],
        } = await dbConnection.raw("select ?::jsonb as stored", [
          JSON.stringify(link),
        ])
        expect(Object.keys(stored)).toEqual([Modules.PRICING, Modules.PRODUCT])

        await remoteLink.dismiss(stored)
        expect(await remoteLink.list(link)).toHaveLength(0)

        await remoteLink.create(stored)
        expect(await remoteLink.list(link)).toHaveLength(1)
      })
    })
  },
})
