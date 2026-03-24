import type { BaseMaterialForm, BaseMaterialQuery, BaseMaterialVO } from './model';

import type { ID, IDS, PageResult } from '#/api/common';

import { commonExport } from '#/api/helper';
import { requestClient } from '#/api/request';

/**
 * 查询基础食材物料管理列表
 * @param params
 * @returns 基础食材物料管理列表
 */
export function baseMaterialList(params?: BaseMaterialQuery) {
  return requestClient.get<PageResult<BaseMaterialVO>>('/sk/baseMaterial/list', { params });
}

/**
 * 导出基础食材物料管理列表
 * @param params
 * @returns 基础食材物料管理列表
 */
export function baseMaterialExport(params?: BaseMaterialQuery) {
  return commonExport('/sk/baseMaterial/export', params ?? {});
}

/**
 * 查询基础食材物料管理详情
 * @param materialId
 * @returns 基础食材物料管理详情
 */
export function baseMaterialInfo(materialId: ID) {
  return requestClient.get<BaseMaterialVO>(`/sk/baseMaterial/${materialId}`);
}

/**
 * 新增基础食材物料管理
 * @param data
 * @returns void
 */
export function baseMaterialAdd(data: BaseMaterialForm) {
  return requestClient.postWithMsg<void>('/sk/baseMaterial', data);
}

/**
 * 更新基础食材物料管理
 * @param data
 * @returns void
 */
export function baseMaterialUpdate(data: BaseMaterialForm) {
  return requestClient.putWithMsg<void>('/sk/baseMaterial', data);
}

/**
 * 删除基础食材物料管理
 * @param materialId
 * @returns void
 */
export function baseMaterialRemove(materialId: ID | IDS) {
  return requestClient.deleteWithMsg<void>(`/sk/baseMaterial/${materialId}`);
}
